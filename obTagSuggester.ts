// Credits go to Liam's Periodic Notes Plugin: https://github.com/liamcain/obsidian-periodic-notes
// import { TextInputSuggest } from "./obSuggest";
import memoService from '../services/memoService';
import dailyNotesService from '../services/dailyNotesService';
import { UseVaultTags } from '../memos';

interface TagItem {
  name: string;
  char: string;
  count?: number;
}

// 从Obsidian vault缓存中获取所有标签
const getVaultTagsFromCache = (): string[] => {
  const { app } = dailyNotesService.getState();
  //@ts-expect-error, private method
  const tags: any = app.metadataCache.getTags();
  return [...Object.keys(tags)];
};

// 扫描整个vault中所有文件以收集标签（更全面的扫描）
const scanAllVaultTags = (): string[] => {
  const { app } = dailyNotesService.getState();
  const tags = new Set<string>();
  
  // 获取所有文件
  const files = app.vault.getMarkdownFiles();
  
  for (const file of files) {
    try {
      // 从文件缓存中获取标签
      //@ts-expect-error, private method
      const fileCache = app.metadataCache.getFileCache(file);
      if (fileCache && fileCache.tags) {
        for (const tag of fileCache.tags) {
          tags.add(tag.tag);
        }
      }
      
      // 同时检查嵌入式标签（如 frontmatter 中的 tags）
      if (fileCache && fileCache.frontmatter) {
        const frontmatter = fileCache.frontmatter;
        if (frontmatter.tags) {
          const frontmatterTags = Array.isArray(frontmatter.tags)
            ? frontmatter.tags
            : [frontmatter.tags];
          for (const tag of frontmatterTags) {
            tags.add('#' + tag);
          }
        }
        // 检查 yaml-tag 格式
        if (frontmatter['yaml-tags']) {
          const yamlTags = Array.isArray(frontmatter['yaml-tags'])
            ? frontmatter['yaml-tags']
            : [frontmatter['yaml-tags']];
          for (const tag of yamlTags) {
            tags.add('#' + tag);
          }
        }
      }
    } catch (error) {
      // 忽略读取错误的文件
      console.debug(`无法读取文件 ${file.path} 的标签`);
    }
  }
  
  return Array.from(tags);
};

// 获取标签使用频率（用于排序）
const getTagUsageCount = (tag: string): number => {
  const { app } = dailyNotesService.getState();
  //@ts-expect-error, private method
  const tags: any = app.metadataCache.getTags();
  return tags[tag] || 0;
};

// 组合获取所有可用标签
const getAllAvailableTags = (): TagItem[] => {
  const tags = scanAllVaultTags();
  
  // 转换为TagItem格式并按使用频率排序
  return tags
    .map((tag) => ({
      name: tag.startsWith('#') ? tag.slice(1) : tag,
      char: tag,
      count: getTagUsageCount(tag),
    }))
    .sort((a, b) => (b.count || 0) - (a.count || 0));
};

const etTags = (): string[] => {
  const { app } = dailyNotesService.getState();
  //@ts-expect-error, private method
  const tags: any = app.metadataCache.getTags();
  return [...Object.keys(tags)].map((p) => p.split('#').pop());
};

export const usedTags = (selectText: string): TagItem[] => {
  let allTags: TagItem[];

  if (UseVaultTags) {
    // 使用完整的vault扫描，获取所有标签及其使用频率
    allTags = getAllAvailableTags();
  } else {
    // 仅使用memos中已存在的标签
    const { tags } = memoService.getState();
    allTags = tags.map((tag: string) => ({
      name: tag,
      char: tag,
    }));
  }

  if (!selectText || selectText.trim() === '') {
    // 如果没有搜索文本，返回前20个最常用的标签
    return allTags.slice(0, 20);
  }

  const lowerCaseInputStr = selectText.toLowerCase();
  const usedTagsList: TagItem[] = [];

  allTags.forEach((tag: TagItem) => {
    if (tag && tag.name && tag.name.toLowerCase().includes(lowerCaseInputStr)) {
      usedTagsList.push(tag);
    }
  });

  return usedTagsList;
};

// 获取所有标签（不进行过滤）
export const getAllTags = (): TagItem[] => {
  return getAllAvailableTags();
};

// 强制刷新标签缓存（当vault中有新标签时调用）
export const refreshTagCache = (): void => {
  // 清除内部缓存，下次调用时会重新扫描
  // Obsidian的metadataCache会自动更新，所以这里不需要手动清除
};

// 导出获取vault中所有标签的方法，供外部使用
export const scanVaultTags = (): string[] => {
  return scanAllVaultTags();
};

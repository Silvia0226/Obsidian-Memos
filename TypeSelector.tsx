import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHECKBOX_TYPES,
  getCheckboxTypeList,
  type CheckboxTypeConfig,
} from '../helpers/checkboxTypes';
import { usePopper } from 'react-popper';
import { Platform } from 'obsidian';

interface TypeSelectorProps {
  currentCheckboxType: string;
  showTypeSelector: boolean;
  onTypeSelect: (typeKey: string) => void;
  onClose: () => void;
  triggerElement: HTMLElement | null;
}

const TypeSelector: React.FC<TypeSelectorProps> = ({
  currentCheckboxType,
  showTypeSelector,
  onTypeSelect,
  onClose,
  triggerElement,
}) => {
  const [popperElement, setPopperElement] = useState<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 使用Popper进行定位
  const popper = usePopper(triggerElement, popperElement, {
    placement: 'bottom-start',
    modifiers: [
      {
        name: 'offset',
        options: {
          offset: [0, 8],
        },
      },
      {
        name: 'flip',
        options: {
          allowedAutoPlacements: ['bottom-start', 'top-start', 'bottom-end', 'top-end'],
        },
      },
      {
        name: 'preventOverflow',
        options: {
          boundary: 'document',
        },
      },
    ],
  });

  // 点击外部关闭
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        containerRef.current &&
        !containerRef.current.contains(target) &&
        !target.closest('.checkbox-type-wrapper')
      ) {
        onClose();
      }
    };

    if (showTypeSelector) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showTypeSelector, onClose]);

  // 处理键盘导航
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent, index: number, total: number) => {
      let newIndex = index;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          newIndex = index < total - 1 ? index + 1 : 0;
          break;
        case 'ArrowUp':
          event.preventDefault();
          newIndex = index > 0 ? index - 1 : total - 1;
          break;
        case 'Enter':
          event.preventDefault();
          const typeList = getCheckboxTypeList();
          onTypeSelect(typeList[index].key);
          break;
        case 'Escape':
          event.preventDefault();
          onClose();
          break;
      }

      // 聚焦到新的选项
      if (newIndex !== index) {
        const typeList = getCheckboxTypeList();
        const newKey = typeList[newIndex].key;
        const newElement = containerRef.current?.querySelector(
          `[data-type="${newKey}"]`,
        ) as HTMLElement;
        newElement?.focus();
      }
    },
    [onTypeSelect, onClose],
  );

  if (!showTypeSelector) {
    return null;
  }

  const typeList = getCheckboxTypeList();

  return (
    <div
      ref={containerRef}
      className="checkbox-type-selector"
      style={popper.styles.popper}
      {...popper.attributes.popper}
      role="dialog"
      aria-label="复选框类型选择器"
    >
      <div className="type-selector-header">
        <span className="header-title">选择类型</span>
        <span className="header-hint">按 ESC 关闭</span>
      </div>
      <div className="type-grid">
        {typeList.map(({ key, config }, index) => (
          <div
            key={key}
            className={`type-option ${currentCheckboxType === key ? 'active' : ''}`}
            data-type={key}
            tabIndex={0}
            onClick={() => onTypeSelect(key)}
            onKeyDown={(e) => handleKeyDown(e, index, typeList.length)}
            title={config.description}
            role="option"
            aria-selected={currentCheckboxType === key}
          >
            <div className="type-icon-wrapper" style={{ '--type-color': config.color } as React.CSSProperties}>
              <config.icon className="type-icon" />
            </div>
            <div className="type-info">
              <span className="type-symbol">{config.symbol}</span>
              <span className="type-label">{config.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TypeSelector;

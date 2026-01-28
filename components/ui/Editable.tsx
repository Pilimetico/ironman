import React from 'react';
import { useContent } from '../../context/ContentContext';

interface EditableTextProps {
  section: string;
  field: string;
  className?: string;
  as?: string;
  children?: React.ReactNode;
}

export const EditableText: React.FC<EditableTextProps> = ({ section, field, className = '', as = 'div', children }) => {
  const { content, isEditing, updateText } = useContent();
  
  // @ts-ignore
  const textValue = content[section]?.[field] || children;

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (isEditing) {
      updateText(section, field, e.currentTarget.innerText);
    }
  };

  // Replace select-none if present to ensure editing works
  const editableClassName = isEditing ? className.replace('select-none', '') : className;
  const Tag = as as any;

  return (
    <Tag
      className={editableClassName}
      contentEditable={isEditing}
      suppressContentEditableWarning={true}
      onBlur={handleBlur}
    >
      {textValue}
    </Tag>
  );
};

interface EditableImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  section: string;
  field: string;
}

export const EditableImage: React.FC<EditableImageProps> = ({ section, field, className, ...props }) => {
  const { content, isEditing, updateImage } = useContent();
  
  // @ts-ignore
  const srcValue = content[section]?.[field];

  const handleClick = (e: React.MouseEvent) => {
    if (isEditing) {
      e.preventDefault();
      e.stopPropagation();
      updateImage(section, field, srcValue);
    }
  };

  return (
    <div className={`relative w-full h-full ${isEditing ? 'editable-img-wrapper cursor-pointer' : ''}`} onClick={handleClick}>
      <img src={srcValue} className={className} {...props} />
    </div>
  );
};
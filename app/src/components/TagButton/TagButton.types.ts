import type { Tag } from '../../catalog';

export interface TagButtonProps {
  tag: Tag;
  selected?: boolean;
  removable?: boolean;
  onClick: () => void;
}

export class DropzoneA11yService {
  getDropzoneAriaAttributes(isDragActive: boolean) {
    return {
      'role': 'button',
      'tabIndex': 0,
      'aria-label': 'Upload profile avatar. Drag and drop image file here or click to browse.',
      'aria-dropeffect': 'copy' as const,
      'aria-describedby': 'avatar-size-limit-info',
      'data-drag-active': isDragActive
    };
  }
}

export interface TagListA11yProps {
  containerRole: string;
  itemRole: string;
  ariaLabel: string;
  flexWrapEnabled: boolean;
}

export class BountyTagsA11yService {
  public getTagListA11y(): TagListA11yProps {
    return {
      containerRole: 'list',
      itemRole: 'listitem',
      ariaLabel: 'Technology tags',
      flexWrapEnabled: true
    };
  }
}

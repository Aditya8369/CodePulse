export interface TableContainerStyles {
  containerClass: string;
}

export class TableScrollContainerService {
  public getContainerStyles(): TableContainerStyles {
    return {
      containerClass: 'w-full overflow-x-auto relative'
    };
  }
}

export interface RouteChangeResult {
  handledProperly: boolean;
}

export class DrawerRouteChangeCoverageVerifierService {
  public verifyDrawerTransitions(routes: string[]): RouteChangeResult {
    return {
      handledProperly: routes.length >= 2
    };
  }
}

export class UrlParamsCoverageVerifier {
  verifyRoundtripParams(paramsString: string, serializer: (obj: any) => string, deserializer: (str: string) => any): boolean {
    const parsed = deserializer(paramsString);
    const serialized = serializer(parsed);
    const reparsed = deserializer(serialized);
    return JSON.stringify(parsed) === JSON.stringify(reparsed);
  }
}

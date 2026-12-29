/** Local-only: never fetch rules from api2.requestly.io. */
export const getConfigfromApi = async (_apiKey: string): Promise<any> => {
  throw new Error("Remote config API disabled in local-only mode");
};

export default getConfigfromApi;

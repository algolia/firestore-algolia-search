import mockedEnv from 'mocked-env';
import { version } from '../src/version';

let restoreEnv;

describe('extension', () => {
  const mockedAlgoliaSearch = globalThis.mockSearchModule();
  const defaultEnvironment = globalThis.defaultEnvironment;
  beforeEach(() => {
    restoreEnv = mockedEnv(defaultEnvironment);
  });

  test('functions are exported', () => {
    const exportedFunctions = jest.requireActual('../src');
    expect(exportedFunctions.executeIndexOperation).toBeInstanceOf(Function);
  });

  describe('extension.executeIndexOperation', () => {
    test('algolia search client and user agent are initialized lazily', () => {
      expect(mockedAlgoliaSearch).not.toHaveBeenCalled();
      jest.requireActual('../src').getClient();
      expect(mockedAlgoliaSearch).toHaveBeenCalled();
      expect(mockedAlgoliaSearch).toHaveBeenCalledWith(
        defaultEnvironment.ALGOLIA_APP_ID,
        defaultEnvironment.ALGOLIA_API_KEY,
      );
      expect(globalThis.mockedAddAlgoliaAgent).toHaveBeenCalled();
      expect(globalThis.mockedAddAlgoliaAgent).toHaveBeenCalledWith(
        'firestore_integration',
        version
      );
    });
  });
});

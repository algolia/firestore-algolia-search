import * as functionsTestInit from 'firebase-functions-test';

export const mockedAddAlgoliaAgent = jest.fn();

export const mockedPartialUpdateObject = jest.fn();
export const mockedSaveObjects = jest.fn();
export const mockedSaveObject = jest.fn();
export const mockedDeleteObject = jest.fn();

export const mockIndexer = () => {
  let functionsTest = functionsTestInit();
  return functionsTest.wrap(require('../../src').executeIndexOperation);
};

export const mockSearchModule = () => {
  jest.mock('algoliasearch');
  const mockedAlgoliaSearch: jest.MockedFunction<any> = jest.mocked(require('algoliasearch').algoliasearch, true);
  mockedAlgoliaSearch.mockReturnValue({
    addAlgoliaAgent: mockedAddAlgoliaAgent,
    saveObject: mockedSaveObject,
    saveObjects: mockedSaveObjects,
    deleteObject: mockedDeleteObject,
    partialUpdateObject: mockedPartialUpdateObject,
  });
  return mockedAlgoliaSearch;
};

export const mockIndexerResult = (document, data) => {
  console.log('mockIndexerResult');
  const indexer = mockIndexer();

  console.log('indexer', indexer);
  return indexer({
    data: document,
    time: new Date().toISOString(),
    ...(data as object),
  } as any);
};

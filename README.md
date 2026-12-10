# Search Firestore with Algolia

**Author**: Algolia (**[https://www.algolia.com](https://www.algolia.com)**)

**Description**: Enable full text search of your Cloud Firestore data with Algolia.

**Details**: Use this function kit to index your Cloud Firestore data to [Algolia](https://www.algolia.com/doc/) and keep it synced.

You can then [configure your relevance](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/in-depth/relevant-sort) using the [Algolia dashboard](https://www.algolia.com/dashboard) or [API clients](https://www.algolia.com/doc/libraries/sdk). From there, you can use Algolia's [front-end libraries](https://www.algolia.com/doc/ui-libraries) to incorporate search components into your Firebase app's UI.

<!-- FIREBASE_EXTENSION_REPLACEMENT: extension="firestore-algolia-search" package="@algolia/firestore-search" -->
> [!NOTE]
> This repo still contains references of the legacy Firebase Extension [`firestore-algolia-search`](https://extensions.dev/extensions/algolia/firestore-algolia-search) which is now deprecated.
> If you are still using the extension, migrate to the [@algolia/firestore-search](https://www.npmjs.com/package/@algolia/firestore-search) kit by following the [migration guide](https://firebase.google.com/docs/extensions/users/migrate).

---

We welcome [bug reports and feature requests](https://github.com/algolia/firestore-algolia-search/issues/new) as well as pull requests in this GitHub repository.

### Firebase CLI

Requires `firebase-tools` 15.32.0 or later.

```bash
firebase functions:kits:install --package @algolia/firestore-search --project <your-project-id>
firebase deploy --only functions:<kit-instance-id> --project <your-project-id>
```

---

#### Details

Use this function kit to index your Cloud Firestore data to Algolia and keep it synced.  The function kit is applied and configured on a Firestore [collection](https://firebase.google.com/docs/firestore/data-model#collections) or [subcollection](https://firebase.google.com/docs/firestore/data-model#subcollections).

This function kit listens for changes on the specified collection. If you add a [document](https://firebase.google.com/docs/firestore/data-model#documents), the function kit indexes it as a [record in Algolia](https://support.algolia.com/hc/en-us/articles/4406981906833-What-is-a-record). The function kit only indexes the fields defined in the function kit configuration and uses the [document Id](https://firebase.google.com/docs/firestore/manage-data/add-data#add_a_document) as the Algolia [object Id](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/in-depth/what-is-in-a-record#unique-record-identifiers).

Anytime you update a document, the function kit propagates the update to the corresponding Algolia record. If you delete a document, the function kit removes the corresponding Algolia record.

#### Additional setup

Before installing this function kit, make sure that you've set up:
- [Cloud Firestore database](https://firebase.google.com/docs/firestore/quickstart) in your Firebase project.
- [Algolia](https://www.algolia.com/) account.


#### Billing

This function kit uses the following Firebase services which may have associated charges:

- Cloud Firestore
- Cloud Functions

This function kit also uses the following third-party services:

- Algolia ([pricing information](https://www.algolia.com/pricing))

You are responsible for any costs associated with your use of these services.

#### Note from Firebase

To install this function kit, your Firebase project must be on the Blaze (pay-as-you-go) plan. You will only be charged for the resources you use. Most Firebase services offer a free tier for low-volume use. [Learn more about Firebase billing.](https://firebase.google.com/pricing)

You will be billed a small amount (typically less than $0.10) when you install or reconfigure this function kit. See Cloud Functions under [Firebase Pricing](https://firebase.google.com/pricing) for a detailed explanation.

#### Configuration Parameters

Cloud Functions Location: Where do you want to deploy the functions created for this function kit?
  You usually want a location close to your database.
  For help selecting a location, refer to the
  [location selection guide](https://firebase.google.com/docs/functions/locations).
  > [!NOTE]
  > The CLI also asks for `FUNCTION_DEFAULT_REGION`. This prompt comes from the generated kit template and has no default.
  > The functions in this kit use the `LOCATION` parameter instead, so you can enter the same region you use for `LOCATION`
  > (for example `us-central1`).

- Database Id: Enter the database id that contains the collection(s) that you want to monitor?
  Firebase supports [multiple databases](https://cloud.google.com/blog/products/databases/manage-multiple-firestore-databases-in-a-project) in a project.  In order to use a non default database, enter the database Id.

- Collection Path: What is the path to the Cloud Firestore collection where the function kit should monitor for changes?
  For subcollection, the syntax is `parent_collection/{parentId}/target_collection`. (please note, there is not depublication process on subcollections).

- Fields: What document fields should be indexed to provide the best search experience? For more information on which fields to index to Algolia, see the [Algolia documentation on records](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/#algolia-records).
  This can be a comma separated list or left blank to index all fields.
  For performance reasons, [record size is limited](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/in-depth/index-and-records-size-and-usage-limitations/#record-size-limits).
  If you're receiving errors that your records are too large, refer to the [reducing record size documentation](https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/how-to/reducing-object-size/).

- Force Data Sync: Are you facing data inconsistent issues possibly due to race conditions?
  This setting will make sure the function is using the latest data from Firestore by making another read call before processing and sending to Algolia.

- Algolia Application ID: What is the Algolia Application Id?
  This is the Algolia application you want to index your data to.
  You can find your credentials including application ID on your Algolia dashboard,
  under the [API keys tab](https://dashboard.algolia.com/account/api-keys).

- Algolia API Key: What is your Algolia API key?
  We recommend [creating a new API key](https://www.algolia.com/doc/guides/security/api-keys#create-and-manage-your-api-keys)
  with "addObject" and "deleteObject" permissions.
  **Do not use the Admin API key**.

- Algolia Index Name: What is the Algolia index name?
  This is the name of the [Algolia index](https://support.algolia.com/hc/en-us/articles/4406981910289-What-is-an-index)
  where the records will be persisted.
  Refer to [name your indices](https://www.algolia.com/doc/guides/sending-and-managing-data/manage-indices-and-apps/manage-indices#name-your-indices) for more information.

- Alternative Object Id: Are you looking to use another Firestore document property or document path as the Algolia ObjectID?
  Specify an alternative Firestore document property to use for the Algolia record Id.  Use `(path)` if the document path is desired as the Algolia ObjectID.  The default is the Firestore document Id.
  **If you set this property, make sure to clear out the Algolia Index since the ObjectID will be different resulting in duplicate records.**

- Transform Function Name (experimental): What is the Firebase Cloud Function Name?
  This is the name of the Firestore Cloud Function for transforming the data before transmitting to Algolia for indexing.
  This function should be deployed to the same Firebase Project and Location as the Firestore/Algolia function kit.
  Refer to [Call functions for your app](https://firebase.google.com/docs/functions/callable).
  Below is an example of a Transform function used for my testing:
  ```javascript
    import * as functions from "firebase-functions";

    const doStuffToData = (payload: any) => {
      return {
      ...payload,
      "hello": "world",
      };
    };

    export const helloWorld = functions.https.onCall((payload) => {
      const transformedData = doStuffToData(payload);
      return transformedData;
    });
  ```
  **Note**: The Transform Firebase Function should be set up to unauthenticated users at this time.

- Do Full Indexing (`DO_FULL_INDEXING`): Should existing documents in the Firestore collection be indexed?
  When set to `true`, a full indexing run is triggered automatically after the first deploy and after every redeploy. The default is `false`.

#### Cloud Functions

- **executeIndexOperation:** Firestore document-triggered function that creates, updates, or deletes data in Algolia.
- **executeFullIndexOperation:** Cloud Task-triggered function that indexes all existing documents in the collection, in batches of 250. This function is triggered automatically after the first deploy and after every redeploy if you set `DO_FULL_INDEXING` to `true` (default `false`).

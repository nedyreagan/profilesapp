import { type ClientSchema, a, defineData } from '@aws-amplify/backend';
import { postConfirmation } from '../auth/post-confirmation/resource';

const schema = a.schema({
  UserProfile: a
    .model({
      email: a.string().required(),
      profileOwner: a.string().required(),
    })
    .authorization((allow) => [
      allow.ownerDefinedIn('profileOwner'),
      allow.resource(postConfirmation),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
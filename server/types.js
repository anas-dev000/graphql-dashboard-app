import {
  GraphQLObjectType,
  GraphQLID,
  GraphQLString,
  GraphQLInt,
  GraphQLList,
} from "graphql";
import { fieldsList } from "graphql-fields-list";

export const UserType = new GraphQLObjectType({
  name: "User",
  fields: () => ({
    id: { type: GraphQLID },
    firstName: { type: GraphQLString },
    age: { type: GraphQLInt },
    company: {
      type: CompanyType,
      async resolve(parent, args, context, info) {
        // build selection fields requested by client for Company
        const fields = fieldsList(info) || [];
        const selectionsField = {};

        for (let i = 0; i < fields.length; i++) {
          selectionsField[fields[i]] = 1;
        }

        if (!parent.companyId) return null;

        // follow lecture style: pass an object { id, selectionsField } to the loader
        return await context.companyLoader.load({
          id: parent.companyId,
          selectionsField,
        });
      },
    },
  }),
});

export const CompanyType = new GraphQLObjectType({
  name: "Company",
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    slogan: { type: GraphQLString },
    users: {
      type: new GraphQLList(UserType),
      async resolve(parent, args, context) {
        // lecture used parent._id — good to keep that
        return await context.usersByCompanyLoader.load(parent._id);
      },
    },
  }),
});

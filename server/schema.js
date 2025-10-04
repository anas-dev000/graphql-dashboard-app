import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLID,
  GraphQLList,
  GraphQLString,
  GraphQLInt,
  GraphQLError,
} from "graphql";
import { UserType, CompanyType } from "./types.js";
import User from "./models/userModel.js";
import Company from "./models/companyModel.js";
import { fieldsList } from "graphql-fields-list";

// Root Query (READ)
const RootQuery = new GraphQLObjectType({
  name: "RootQuery",
  fields: {
    // Get single user
    user: {
      type: UserType,
      args: { id: { type: GraphQLID } },
      resolve: async (_, { id }) => await User.findById(id),
    },

    // Get all users (with selection fields handling)
    users: {
      type: new GraphQLList(UserType),
      async resolve(_, __, ___, info) {
        const fields = fieldsList(info) || [];
        const selectionsField = {};

        for (let i = 0; i < fields.length; i++) {
          // if client requested 'company' field, we must select companyId from users
          if (fields[i] === "company") {
            selectionsField["companyId"] = 1;
            continue;
          }
          selectionsField[fields[i]] = 1;
        }

        // if no selection (client didn't request specific scalar fields), fetch all
        const query = Object.keys(selectionsField).length
          ? User.find().select(selectionsField)
          : User.find();
        const users = await query.exec();
        return users;
      },
    },

    // Get single company
    company: {
      type: CompanyType,
      args: { id: { type: GraphQLID } },
      resolve: async (_, { id }) => await Company.findById(id),
    },

    // Get all companies
    companies: {
      type: new GraphQLList(CompanyType),
      resolve: async () => await Company.find(),
    },
  },
});

// Mutations (CREATE, UPDATE, DELETE)
const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    //  USER CRUD
    addUser: {
      type: UserType,
      args: {
        firstName: { type: GraphQLString },
        age: { type: GraphQLInt },
        companyId: { type: GraphQLID },
      },
      resolve: async (_, args) => {
        if (args.companyId) {
          const comp = await Company.findById(args.companyId);
          if (!comp) throw new GraphQLError("Company not found");
        }
        const user = new User(args);
        return await user.save();
      },
    },
    updateUser: {
      type: UserType,
      args: {
        id: { type: GraphQLID },
        firstName: { type: GraphQLString },
        age: { type: GraphQLInt },
        companyId: { type: GraphQLID },
      },
      resolve: async (_, args) => {
        if (args.companyId) {
          const comp = await Company.findById(args.companyId);
          if (!comp) throw new GraphQLError("Company not found");
        }
        return await User.findByIdAndUpdate(args.id, args, { new: true });
      },
    },
    deleteUser: {
      type: UserType,
      args: { id: { type: GraphQLID } },
      resolve: async (_, { id }) => {
        return await User.findByIdAndDelete(id);
      },
    },

    // COMPANY CRUD
    addCompany: {
      type: CompanyType,
      args: {
        name: { type: GraphQLString },
        slogan: { type: GraphQLString },
      },
      resolve: async (_, args) => {
        const company = new Company(args);
        return await company.save();
      },
    },
    updateCompany: {
      type: CompanyType,
      args: {
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        slogan: { type: GraphQLString },
      },
      resolve: async (_, args) => {
        return await Company.findByIdAndUpdate(args.id, args, { new: true });
      },
    },
    deleteCompany: {
      type: CompanyType,
      args: { id: { type: GraphQLID } },
      resolve: async (_, { id }) => {
        return await Company.findByIdAndDelete(id);
      },
    },
  },
});

export const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation,
});

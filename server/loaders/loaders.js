import DataLoader from "dataloader";
import { Company, User } from "../models/index.js"; // see note below
import mongoose from "mongoose";


// companyLoader expects items like { id, selectionsField }
export const companyLoader = new DataLoader(async (items) => {
  // items: [{ id, selectionsField }, ...]
  const companyIds = items.map((it) => it.id);

  // filter valid ObjectIds
  const filteredIds = companyIds.filter((id) => mongoose.Types.ObjectId.isValid(id));

  // Build merged projection (so we request all needed fields once)
  // selectionsField may be undefined for some items; merge safely
  const mergedProjection = items.reduce((acc, it) => {
    if (it.selectionsField && typeof it.selectionsField === "object") {
      Object.keys(it.selectionsField).forEach((k) => (acc[k] = 1));
    }
    return acc;
  }, {});

  // If projection empty, don't pass select() to get full doc
  let query = Company.find({ _id: { $in: filteredIds.length ? filteredIds : companyIds } });
  if (Object.keys(mergedProjection).length) {
    query = query.select(mergedProjection);
  }

  const companies = await query.exec();

  // map back in same order as companyIds
  return companyIds.map((cid) => {
    const found = companies.find((c) => c._id.toString() === (cid ? cid.toString() : cid));
    return found || null;
  });
});

// usersByCompanyLoader: gets companyId keys and returns array-of-users per company
export const usersByCompanyLoader = new DataLoader(async (companyIds) => {
  // filter valid ids
  const filtered = companyIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
  const users = await User.find({ companyId: { $in: filtered.length ? filtered : companyIds } }).exec();

  return companyIds.map((compId) =>
    users.filter((u) => u.companyId && u.companyId.toString() === compId.toString())
  );
});

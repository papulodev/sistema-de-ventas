import { create } from "zustand";
import { insertCompany } from "../supabase/rpc/company";

interface CompanyStore {
  id_company: number;
  name_company: string;
  insertCompany: (param: any) => void;
}

export const useCompanyStore = create<CompanyStore>((set) => ({
  id_company: 0,
  name_company: "",
  insertCompany: async (param) => {
    const response = await insertCompany(param);
  }
}));
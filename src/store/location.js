import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { locations } from "#constants";


const DEFAULT_lOCATION = locations.work;

const useLocationStore = create(
    immer((set)=>({
        activeLocation: DEFAULT_lOCATION,

        setActiveLocation: (location = null)=>
            set((state)=>{
                state.activeLocation = location;
            }),

        resetActiveLocation: ()=>
            set((state)=>{
                state.activeLocation = DEFAULT_lOCATION;
            }),
    })),
);


export default useLocationStore;
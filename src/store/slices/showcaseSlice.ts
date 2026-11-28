import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { showcaseSlides } from "../../data";
import type { PillarId } from "../../types";

interface ShowcaseState {
  activeSlide: number;
  selectedPillarId: PillarId | null;
}

const initialState: ShowcaseState = {
  activeSlide: 0,
  selectedPillarId: null,
};

const showcaseSlice = createSlice({
  name: "showcase",
  initialState,
  reducers: {
    nextSlide(state) {
      state.activeSlide = (state.activeSlide + 1) % showcaseSlides.length;
    },
    prevSlide(state) {
      state.activeSlide = (state.activeSlide - 1 + showcaseSlides.length) % showcaseSlides.length;
    },
    setSlide(state, action: PayloadAction<number>) {
      const idx = action.payload;
      if (idx >= 0 && idx < showcaseSlides.length) {
        state.activeSlide = idx;
      }
    },
    selectPillar(state, action: PayloadAction<PillarId | null>) {
      state.selectedPillarId = action.payload;
    },
  },
});

export const { nextSlide, prevSlide, setSlide, selectPillar } = showcaseSlice.actions;

export default showcaseSlice.reducer;

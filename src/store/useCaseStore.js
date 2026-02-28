import { create } from 'zustand';

const defaultState = {
  currentStage: 1,
  subject: '',
  teachingObjective: '',
  caseData: null,
  inputItems: [],
  generatedExhibits: [],
  rubrics: [],
  loading: {},
  error: null
};

export const useCaseStore = create((set) => ({
  ...defaultState,
  setStage: (stage) => set({ currentStage: stage }),
  setLoading: (key, value) => set((state) => ({ loading: { ...state.loading, [key]: value } })),
  setError: (error) => set({ error }),
  setCaseIdeation: ({ subject, teachingObjective, caseData }) => set({ subject, teachingObjective, caseData }),
  updateCaseData: (caseData) => set({ caseData }),
  setInputItems: (inputItems) => set({ inputItems }),
  setGeneratedExhibits: (generatedExhibits) => set({ generatedExhibits }),
  updateSingleExhibit: (exhibitId, updated) =>
    set((state) => ({
      generatedExhibits: state.generatedExhibits.map((ex) => (ex.exhibitId === exhibitId ? { ...ex, ...updated } : ex))
    })),
  setRubrics: (rubrics) => set({ rubrics }),
  importCase: (payload) =>
    set({
      currentStage: 5,
      subject: payload.subject,
      caseData: {
        caseTitle: payload.caseTitle,
        storyline: payload.storyline,
        learningOutcomes: payload.learningOutcomes,
        learningOutcomeDescriptions: payload.learningOutcomeDescriptions,
        caseDescription: payload.caseDescription,
        exhibits: payload.exhibits.map((ex) => ({
          exhibitId: ex.exhibitId,
          exhibitTitle: ex.exhibitTitle,
          exhibitDescription: ex.exhibitDescription ?? '',
          exhibitType: ex.exhibitType
        }))
      },
      generatedExhibits: payload.exhibits,
      inputItems: payload.inputItems,
      rubrics: payload.rubrics
    })
}));

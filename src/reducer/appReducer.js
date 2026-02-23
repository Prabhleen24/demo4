export const initialState = {
  ui: {
    darkMode: false,
  },
  profile: {
    name: "Your Name",
    title: "Full Stack Developer",
    bio: "I love building web apps with React and Node.js.",
  },
  degrees: [
    { id: 1, name: "B.Tech Computer Science", year: "2022 - 2026" },
  ],
  skills: ["React", "MUI", "Node.js", "Python", "SQL"],
  projects: [
    {
      id: 1,
      title: "Portfolio Website",
      description: "Personal portfolio built with React and MUI",
    },
  ],
  researchPapers: [
    {
      id: 1,
      title: "AI in Web Development",
      journal: "IEEE",
    },
  ],
};

export function appReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        ui: { ...state.ui, darkMode: !state.ui.darkMode },
      };

    case "ADD_SKILL":
      return {
        ...state,
        skills: [...state.skills, action.payload],
      };

    case "ADD_PROJECT":
      return {
        ...state,
        projects: [...state.projects, action.payload],
      };

    default:
      return state;
  }
}
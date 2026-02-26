type PromptTexts = {
  plot: string;
  manuscriptDraft: string;
  manuscriptCompleted: string;
};

type PlotPromptArgs = {
  type: "plot";
  plot: string;
  prompts: PromptTexts;
};

type ManuscriptPromptArgs = {
  type: "manuscript";
  completed: boolean;
  title?: string;
  manuscript: string;
  plot: string;
  prompts: PromptTexts;
};

type BuildPromptArgs = PlotPromptArgs | ManuscriptPromptArgs;

export function buildPrompt(args: BuildPromptArgs): string {
  if (args.type === "plot") {
    const { plot, prompts } = args;

    return [
      prompts.plot,
      "【ここからプロット】",
      plot,
    ].join("\n");
  }

  const {
    completed,
    title,
    manuscript,
    plot,
    prompts,
  } = args;

  const requestHeader = completed
    ? prompts.manuscriptCompleted
    : prompts.manuscriptDraft;

const titleBlock =
  title && title.trim() !== ""
    ? [`作品タイトル：${title}`, ""]
    : [];

return [
  requestHeader,
  "【ここからプロット】",
  plot,
  "【ここから本文】",
  ...titleBlock,
  manuscript,
].join("\n");


}

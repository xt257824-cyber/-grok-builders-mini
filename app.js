const fields = ["goal", "stack", "constraints", "output"];

function value(id) {
  return document.getElementById(id).value.trim();
}

document.getElementById("generate").addEventListener("click", () => {
  const goal = value("goal") || "Build a small useful web tool";
  const stack = value("stack") || "HTML, CSS, JavaScript";
  const constraints = value("constraints") || "Keep it simple and runnable without a build step";
  const output = value("output") || "Complete files and brief run instructions";

  document.getElementById("result").value = [
    "You are helping me build a small project with Grok Build.",
    "",
    `Goal: ${goal}`,
    `Stack: ${stack}`,
    `Constraints: ${constraints}`,
    `Desired output: ${output}`,
    "",
    "Please produce the files, explain how to run them, and keep the scope minimal."
  ].join("\n");
});

fields.forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    document.getElementById("result").value = "";
  });
});

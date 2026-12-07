const source = new EventSource("/updates");

source.addEventListener("updates", (ev) => {
  const paths = JSON.parse(ev.data) as string[];
  const ts = Temporal.Now.instant().epochMilliseconds;

  for (const path of paths) {
    if ("src/index.css" === path) {
      document
        .querySelector(`link[href*="${path}"]`)
        ?.setAttribute("href", `/${path}?t=${ts}`);
    }
  }
});

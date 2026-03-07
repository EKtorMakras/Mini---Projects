export const labels = {
  trace: "TRC",
  debug: "DBG",
  info: "INF",
  warn: "WRN",
  error: "ERR",
  fatal: "FAT",
};

const colors = {
  trace: { fg: "white", bg: "grey" },
  debug: { fg: "white", bg: "#444" },
  info: { fg: "white", bg: "green" },
  warn: { fg: "white", bg: "#c70" },
  error: { fg: "white", bg: "red" },
  fatal: { fg: "white", bg: "#a00" },
  app: { fg: "#333", bg: "rgba(200,200,200,.5)" },
  message: {
    info: "green",
    warn: "#c70",
    error: "#e00",
    fatal: "#e00",
  },
};

const fgColor = (color) => `color: ${color};`;
const bgColor = (color) => `background-color: ${color};`;
const paddingX = (left, right) => `padding-left: ${left}; padding-right: ${right};`;
const marginX = (left, right) => `margin-left: ${left}; margin-right: ${right};`;

const createLabel = (fg, bg) => {
  return fgColor(fg) + bgColor(bg) + paddingX("1em", "1em") + marginX("0em", "1em");
};

export const styles = {
  level: Object.fromEntries(
    Object.entries(colors)
      .filter(([key]) => labels[key])
      .map(([key, val]) => [key, createLabel(val.fg, val.bg)])
  ),
  message: {
    info: fgColor(colors.message.info),
    warn: fgColor(colors.message.warn),
    error: fgColor(colors.message.error),
    fatal: fgColor(colors.message.fatal),
  },
  app: createLabel(colors.app.fg, colors.app.bg),
};

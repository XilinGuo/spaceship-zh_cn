import { gradeIndexOf, optionIndexAt, type Control, type Dimension, type StrengthLevel } from "./dimension.ts"

const DIMENSION_NAMES = new Map([
  ["tension", "紧张度"],
  ["turn", "情节走向"],
  ["pace", "节奏"],
  ["voice", "叙事方式"],
  ["mood", "氛围"],
  ["distance", "叙事距离"],
  ["resolution", "悬念"],
  ["mode", "叙事方式"],
  ["focus", "叙事焦点"],
  ["tone", "语调"],
  ["fortune", "角色处境"],
  ["surprise", "意外程度"],
])

const DIMENSION_VALUES = new Map([
  ["calm", "平静"],
  ["tense", "紧张"],
  ["resolve", "化解"],
  ["suspend", "留悬念"],
  ["twist", "反转"],
  ["lingering", "舒缓"],
  ["brisk", "明快"],
  ["action", "动作"],
  ["dialogue", "对话"],
  ["thought", "心理活动"],
  ["dark", "阴暗"],
  ["light", "明朗"],
  ["intimate", "贴近"],
  ["detached", "疏离"],
  ["relaxed", "轻松"],
  ["strained", "紧绷"],
  ["open question", "悬而未决"],
  ["answered", "揭晓答案"],
  ["compressed", "简写"],
  ["expanded", "展开"],
  ["description", "描写"],
  ["wry", "诙谐"],
  ["tender", "温柔"],
  ["somber", "沉郁"],
  ["wondrous", "惊奇"],
  ["outside view", "外部观察"],
  ["inside mind", "内心视角"],
  ["worsens", "变糟"],
  ["improves", "好转"],
  ["expected", "意料之中"],
  ["unexpected", "出乎意料"],
])

export const STRENGTH_LABELS: Record<StrengthLevel, string> = { slight: "弱", moderate: "中", strong: "强" }

export function displayDimensionName(name: string) {
  return DIMENSION_NAMES.get(name) ?? name
}

/** UI labels for built-in controls. The original dimension and its values go to the models. */
export function displayDimension(dimension: Dimension): Dimension {
  const name = displayDimensionName(dimension.name)
  if (dimension.kind === "scale") return { ...dimension, name, low: displayValue(dimension.low), high: displayValue(dimension.high) }
  const options =
    dimension.name === "focus"
      ? dimension.options.map((option) => (option.toLowerCase() === "narrator" ? "叙述者" : option))
      : dimension.options.map(displayValue)
  return { ...dimension, name, options }
}

export function displayControlValue({ dimension, position }: Pick<Control, "dimension" | "position">) {
  if (dimension.kind === "choice") return dimension.options[optionIndexAt(dimension.options.length, position)]
  const { low, high } = dimension
  return [`明显偏向${low}`, `略偏向${low}`, `介于${low}与${high}之间`, `略偏向${high}`, `明显偏向${high}`][gradeIndexOf(position)]
}

function displayValue(value: string) {
  return DIMENSION_VALUES.get(value.toLowerCase()) ?? value
}

// const canvas = document.querySelector("canvas"),
//   context = canvas.getContext("2d"),
//   width = canvas.width,
//   height = canvas.height;



function getName(number) {
  const names = [
    "red",
    "orange",
    "yellow",
    "chartreuse",
    "green",
    "turquoise",
    "cyan",
    "blue",
    "cornflower",
    "indigo",
    "violet",
    "pink"
  ]

  const hue = getHueNumber(number)
  const offsetHue = hue - 10
  const index = Math.round(offsetHue % 360 / 30)
  return names.at(index % 12)
}

function getHueNumber(number) {
  return number * 360
}

function generateColorScheme(points, secondary) {
  const secondaryIndex = secondary - 1
  const colors = points.map((point, index) => {
    const qualities = []
    const hue = getHueNumber(point)
    const name = getName(point)
    qualities.push(hue)
    qualities.push(name)
    if(index === 0) qualities.push("primary")
    if(index === secondaryIndex) qualities.push("secondary")
    if(index === 6) qualities.push("complementary")
    if(index === 2 || index === 10) qualities.push("tertiary")
    if(index === 4 || index === 8) qualities.push("antitertiary")
    if(index === 1 || index === 11) qualities.push("analagous")
    if(index === 5 || index === 7) qualities.push("antianalagous")
    if(index === 3 || index === 9) qualities.push("square")
    if(name === "red") qualities.push("danger")
    if(name === "pink") qualities.push("danger-2")
    if(name === "cornflower") qualities.push("info")
    if(name === "blue") qualities.push("info-2")
    if(name === "indigo") qualities.push("info-3")
    if(name === "yellow") qualities.push("warning")
    if(name === "orange") qualities.push("warning-2")
    if(name === "chartreuse") qualities.push("warning-3")
    if(name === "turquoise") qualities.push("success")
    if(name === "green") qualities.push("success-2")
    return qualities
  })

  console.log({ colors })

  const scheme = {
    primary: colors[0][0],
  }

  const secondaryQualities = colors.find(c => c.includes("secondary"))
  if(secondaryQualities.includes("complementary")) {
    scheme.one = colors[6][0]
    scheme.two = colors[2][0]
    scheme.three = colors[10][0]
  } else if(secondaryQualities.includes("tertiary")) {
    scheme.one = colors[2][0]
    scheme.two = colors[10][0]
    scheme.three = colors[6][0]
  } else if(secondaryQualities.includes("antitertiary")) {
    scheme.one = colors[4][0]
    scheme.two = colors[8][0]
    scheme.three = colors[6][0]
  } else if(secondaryQualities.includes("analagous")) {
    scheme.one = colors[1][0]
    scheme.two = colors[11][0]
    scheme.three = colors[6][0]
  } else if(secondaryQualities.includes("antianalagous")) {
    scheme.one = colors[5][0]
    scheme.two = colors[7][0]
    scheme.three = colors[6][0]
  } else if(secondaryQualities.includes("square")) {
    scheme.one = colors[3][0]
    scheme.two = colors[9][0]
    scheme.three = colors[6][0]
  }

  scheme.warning = colors.find(c => c.includes("warning") || c.includes("warning-2") || c.includes("warning-3"))?.[0]
  scheme.danger = colors.find(c => c.includes("danger") || c.includes("danger-2"))?.[0]
  scheme.success = colors.find(c => c.includes("success") || c.includes("success-2"))?.[0]
  scheme.info = colors.find(c => c.includes("info") || c.includes("info-2") || c.includes("info-3"))?.[0]

  return scheme
}

for (let i = 0; i < 1; i++) {
  const partition = Math.random()
  const segments = Math.round(Math.random() * 20) + 1

  const points = generatePoints(
    partition,
    // segments
    12
  )

  

  const body = document.querySelector("body")

  const firstStep = points.right.curvePoints.at(-1).x - (
    points.right.curvePoints.at(-2)?.x || points.left.curvePoints.at(-1).x
  )

  const firstColor = Math.random()

  console.log({ points })

  const colors = [...points.left.curvePoints, ...points.right.curvePoints].map(c => c.x + firstColor)
  colors.unshift(colors.splice(11,1)[0] - 1)

  const scheme = generateColorScheme(colors, points.left.curvePoints.length + 1)

  console.log({ scheme })

  const l = Math.random() / 4 + 0.7
  const c = Math.random() / 6 + 0.1
/*
  0.9
  0.1
  0.4

  0.6
   0.4
   0.2
*/
  const dark = l * 0.3

  body.setAttribute("style", `--dark: ${dark}; --secondary: ${scheme.one}; --tertiary: ${scheme.two}`)

  const firstPoint = 0

  const divPrimary = document.createElement("div")
  divPrimary.setAttribute("style", `color: oklch(${l} ${c} ${(scheme.primary)} )`)
  // divPrimary.innerText = "Primary"
  body.appendChild(divPrimary)

  const divSecondary = document.createElement("div")
  divSecondary.setAttribute("style", `color: oklch(${l} ${c} ${(scheme.one)} )`)
  // divSecondary.innerText = "Secondary"
  body.appendChild(divSecondary)

  const divTertiary = document.createElement("div")
  divTertiary.setAttribute("style", `color: oklch(${l} ${c} ${(scheme.two)} )`)
  // divTertiary.innerText = "Tertiary"
  body.appendChild(divTertiary)

  const divAccent = document.createElement("div")
  divAccent.setAttribute("style", `color: oklch(${l} ${c} ${(scheme.three)} )`)
  // divAccent.innerText = "Accent"
  body.appendChild(divAccent)

  
  const divSuccess = document.createElement("div")
  divSuccess.setAttribute("style", `color: oklch(${l} ${c} ${(scheme.success)} )`)
  // divSuccess.innerText = "Success"
  body.appendChild(divSuccess)

  const divInfo = document.createElement("div")
  divInfo.setAttribute("style", `color: oklch(${l} ${c} ${(scheme.info)} )`)
  // divInfo.innerText = "Info"
  body.appendChild(divInfo)

  
  const divWarning = document.createElement("div")
  divWarning.setAttribute("style", `color: oklch(${l} ${c} ${(scheme.warning)} )`)
  // divWarning.innerText = "Warning"
  body.appendChild(divWarning)


  
  const divDanger = document.createElement("div")
  divDanger.setAttribute("style", `color: oklch(${l} ${c} ${(scheme.danger)} )`)
  // divDanger.innerText = "Danger"
  body.appendChild(divDanger)
}


function pointAlong([x1, y1], [x2, y2], t) {
  return [
    x1 + (x2 - x1) * t,
    y1 + (y2 - y1) * t
  ];
}

function generatePoints(partition, segments) {
  const perfectSegment = 1 / segments

  const left = {}
  const right = {}


  left.length = partition
  right.length = 1 - partition

  left.side = "left"
  right.side = "right"

  left.segments = Math.min(Math.max(Math.round(left.length / perfectSegment), 1), segments - 1)
  right.segments = Math.round(segments - left.segments)

  const perfectPartition = left.segments * perfectSegment

  left.perfectLength = left.segments * perfectSegment
  right.perfectLength = right.segments * perfectSegment

  left.delta = left.length - left.perfectLength
  right.delta = right.length - right.perfectLength

  const squeezedSide = left.length <= left.perfectLength ? left : right
  const stretchedSide = left.length > left.perfectLength ? left : right

  left.halfLength = left.length / 2
  right.halfLength = right.length / 2

  left.halfPerfectLength = left.perfectLength / 2
  right.halfPerfectLength = right.perfectLength / 2

  // squeezedSide.hypoteneuse = Math.sqrt(Math.pow(squeezedSide.halfPerfectLength, 2) * 2)
  squeezedSide.hypoteneuse = squeezedSide.halfPerfectLength

  squeezedSide.height = Math.sqrt(
    Math.pow(squeezedSide.hypoteneuse, 2) - Math.pow(squeezedSide.halfLength, 2)
  )

  squeezedSide.angle = Math.acos(squeezedSide.halfLength / squeezedSide.hypoteneuse)

  stretchedSide.height = stretchedSide.halfLength * Math.tan(squeezedSide.angle)

  left.pointOne = { x: 0, y: 0 }
  left.controlOne = Object.fromEntries(pointAlong([0, 0], [left.halfLength, left.height], 0.55).map((value, i) => {
    if (i === 0) return ["x", value]
    return ["y", value]
  }))

  left.pointTwo = { x: left.length, y: 0 }
  left.controlTwo = Object.fromEntries(pointAlong([left.length, 0], [left.halfLength, left.height], 0.55).map((value, i) => {
    if (i === 0) return ["x", value]
    return ["y", value]
  }))


  right.pointOne = { x: left.length, y: 0 }
  right.controlOne = Object.fromEntries(pointAlong([left.length, 0], [left.length + right.halfLength, right.height], 0.55).map((value, i) => {
    if (i === 0) return ["x", value]
    return ["y", value]
  }))

  right.pointTwo = { x: left.length + right.length, y: 0 }
  right.controlTwo = Object.fromEntries(pointAlong([left.length + right.length, 0], [left.length + right.halfLength, right.height], 0.55).map((value, i) => {
    if (i === 0) return ["x", value]
    return ["y", value]
  }))

  left.points = [
    {
      pt: left.pointOne,
      right: left.controlOne
    },
    {
      pt: left.pointTwo,
      left: left.controlTwo
    }
  ]

  right.points = [
    {
      pt: right.pointOne,
      right: right.controlOne
    },
    {
      pt: right.pointTwo,
      left: right.controlTwo
    }
  ]

  left.path = BezierPath.create(left.points)
  right.path = BezierPath.create(right.points)

  left.pathLength = left.path.getTotalLength()
  right.pathLength = right.path.getTotalLength()

  left.pathStepLength = left.pathLength / left.segments
  right.pathStepLength = right.pathLength / right.segments

  left.curvePoints = Array(left.segments).fill(null).map((_, i) => {
    return left.path.getPointAtLength((i + 1) * left.pathStepLength)
  })

  right.curvePoints = Array(right.segments).fill(null).map((_, i) => {
    return right.path.getPointAtLength((i + 1) * right.pathStepLength)
  })

  return {
    left, right
  }

}


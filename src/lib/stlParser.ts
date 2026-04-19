import { BufferAttribute, BufferGeometry } from 'three'

export function parseSTL(arrayBuffer: ArrayBuffer): BufferGeometry {
  const view = new DataView(arrayBuffer)
  const isAscii = isASCIISTL(arrayBuffer)

  if (isAscii) {
    return parseASCIISTL(new TextDecoder().decode(arrayBuffer))
  }

  return parseBinarySTL(view)
}

function isASCIISTL(buffer: ArrayBuffer): boolean {
  const view = new Uint8Array(buffer)
  const header = new TextDecoder().decode(view.slice(0, 5))
  return header.toLowerCase() === 'solid'
}

function parseBinarySTL(view: DataView): BufferGeometry {
  const triangles = view.getUint32(80, true)
  const vertices: number[] = []
  const normals: number[] = []

  let offset = 84
  for (let i = 0; i < triangles; i += 1) {
    const nx = view.getFloat32(offset, true)
    const ny = view.getFloat32(offset + 4, true)
    const nz = view.getFloat32(offset + 8, true)
    offset += 12

    for (let j = 0; j < 3; j += 1) {
      vertices.push(
        view.getFloat32(offset, true),
        view.getFloat32(offset + 4, true),
        view.getFloat32(offset + 8, true),
      )
      normals.push(nx, ny, nz)
      offset += 12
    }

    offset += 2
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute(
    'position',
    new BufferAttribute(new Float32Array(vertices), 3),
  )
  geometry.setAttribute('normal', new BufferAttribute(new Float32Array(normals), 3))
  geometry.computeBoundingBox()
  geometry.center()
  return geometry
}

function parseASCIISTL(content: string): BufferGeometry {
  const geometry = new BufferGeometry()
  const vertices: number[] = []
  const vertexPattern =
    /vertex\s+([-+]?[0-9]*\.?[0-9]+([eE][-+]?[0-9]+)?)\s+([-+]?[0-9]*\.?[0-9]+([eE][-+]?[0-9]+)?)\s+([-+]?[0-9]*\.?[0-9]+([eE][-+]?[0-9]+)?)/g

  let match = vertexPattern.exec(content)
  while (match !== null) {
    vertices.push(
      Number.parseFloat(match[1]),
      Number.parseFloat(match[3]),
      Number.parseFloat(match[5]),
    )
    match = vertexPattern.exec(content)
  }

  geometry.setAttribute(
    'position',
    new BufferAttribute(new Float32Array(vertices), 3),
  )
  geometry.computeVertexNormals()
  geometry.computeBoundingBox()
  geometry.center()
  return geometry
}

// How the generated documentation is arranged.

/** Model nodes by subject, from the first part of their type. */
export const modelGroups = [
  ['Land use and development', ['land_use', 'development', 'land', 'planning', 'buildings', 'construction']],
  ['Housing', ['market', 'prices', 'affordability', 'tenure', 'housing', 'investors', 'sorting']],
  ['People and politics', ['population', 'demographics', 'agents', 'migration', 'political', 'governance']],
  ['Economy and work', ['economy', 'trade', 'employment', 'labour', 'productivity', 'commercial', 'retail', 'finance']],
  ['Transport and access', ['accessibility', 'access', 'traffic', 'travel', 'fleet', 'infrastructure']],
  ['Health and education', ['health', 'education']],
  ['Energy, water, waste and food', ['energy', 'water', 'waste', 'reuse', 'food']],
  ['Environment and hazards', ['emissions', 'air', 'noise', 'surface', 'land_cover', 'vegetation', 'habitat', 'hazard']],
  ['Series and weather', ['input']],
];

/** Sections of docs/desktop-app.md (and automation.md) and the pages they become, in order. */
export const guidePages = [
  ['Layout', { file: 'interface', title: 'The window', description: 'The parts of the Probable Cities window and what each is for.' }],
  ['Canvas', { file: 'canvas', title: 'The canvas', description: 'Add, connect, arrange and group nodes on the canvas.' }],
  ['Simulations', { file: 'simulations', title: 'Simulations', description: 'Put several simulations in one graph, chain them and compare them.' }],
  ['Resolution', { file: 'resolution', title: 'Resolution', description: 'Run the same models on parcels, zones or grids of any size.' }],
  ['Policies', { file: 'policies', title: 'Policies', description: 'Change what models see, where and when you choose.' }],
  ['Views', { file: 'views', title: 'Views', description: 'Draw layers on the map and compare simulations.' }],
  ['Inspector', { file: 'inspector', title: 'The inspector', description: 'Set parameters, distributions, connections and model variants.' }],
  ['Running', { file: 'running', title: 'Running and results', description: 'Play one run, run a batch, record maps and set up experiments.' }],
  ['Map', { file: 'map', title: 'The map', description: 'Move around the map, stand it up in 3D, and style its layers.' }],
  ['Files', { file: 'files', title: 'Files and packages', description: 'Save graphs, relink moved data, and package a project to share.' }],
  ['Settings', { file: 'settings', title: 'Settings and recovery', description: 'Performance, appearance, recovery copies and crash logs.' }],
  ['Automation', { file: 'automation', title: 'Command line, Python and agents', description: 'Drive Probable Cities without the desktop app.' }],
];

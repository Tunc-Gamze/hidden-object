import { roomDesigns } from './room-designs.js';

export const collectionRooms = roomDesigns.map((design, index) => {
  const objects = design.pool.map(([id, englishName, turkishName], objectIndex) => {
    const positions = design.zones.map(([x,y,zone]) => ({x,y,zone}));
    return { id, name:turkishName, englishName, turkishName, category:design.theme, sprite:id,
      ...positions[objectIndex], possiblePositions:positions, width:design.size, height:design.size*1.05,
      hit:{width:.10,height:.11}, rotation:0 };
  });
  return { id:design.id, theme:design.theme, name:design.name, subtitle:design.subtitle,
    label:`ODA ${String(index+2).padStart(2,'0')}`, difficulty:design.difficulty,
    availableHints:design.hints, timeLimitSeconds:null, score:{},
    targetPool:design.pool.map(([id])=>id), targetCount:objects.length,
    spawnZones:design.zones.map(([x,y,surface])=>({x,y,surface})), clutterAmount:design.clutter,
    objectScaleRange:[design.size,design.size],
    placement:{minSceneWidth:279,gap:2,maxAttempts:10000},
    scene:{image:`/assets/${design.id}.svg`,width:1200,height:960,description:`${design.subtitle}; farklı çalışma yüzeyleri, mobilyalar ve küçük dekorlarla dolu bir mekân.`}, objects };
});

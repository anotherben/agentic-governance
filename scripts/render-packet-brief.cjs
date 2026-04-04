const fs = require('node:fs');
const path = require('node:path');

function renderPacketBrief(packet) {
  const ownedPaths = (packet.ownedSurface && packet.ownedSurface.paths) || [];
  const entities = (packet.ownedSurface && packet.ownedSurface.entities) || [];
  const lines = [
    `Packet: ${packet.packetId} — ${packet.title}`,
    `Objective: ${packet.objectiveId}`,
    `Status: ${packet.status}`,
    `Allowed adapters: ${packet.allowedAdapters.join(', ')}`,
    `Owned surface kind: ${packet.ownedSurface.kind}`,
    `Owned paths: ${ownedPaths.length ? ownedPaths.join(', ') : 'none'}`,
    `Owned entities: ${entities.length ? entities.join(', ') : 'none'}`,
    `Forbidden surface: ${packet.forbiddenSurface.length ? packet.forbiddenSurface.join(', ') : 'none'}`,
    `Prerequisites: ${packet.prerequisites.length ? packet.prerequisites.join('; ') : 'none'}`,
    `Required evidence: ${packet.requiredEvidence.length ? packet.requiredEvidence.join('; ') : 'none'}`,
    `If scope leaks: ${packet.splitPolicy}`,
    `If blocked: ${packet.blockPolicy}`
  ];

  return lines.join('\n');
}

function readPacket(packetPath) {
  return JSON.parse(fs.readFileSync(packetPath, 'utf8'));
}

if (require.main === module) {
  const packetPath = process.argv[2];
  if (!packetPath) {
    console.error('Usage: node scripts/render-packet-brief.cjs <packet.json>');
    process.exit(1);
  }

  const absolutePath = path.resolve(packetPath);
  if (!fs.existsSync(absolutePath)) {
    console.error(`Packet not found: ${absolutePath}`);
    process.exit(1);
  }

  console.log(renderPacketBrief(readPacket(absolutePath)));
}

module.exports = {
  renderPacketBrief,
  readPacket
};


<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-himawari — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-himawari-v1`
- **Display Name**: Himawari Solar PV Module Manufacturing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `himawariSolarPvManufacturingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `himawariSolarPvManufacturingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PolysiliconFeedstock` (PK: `entityId`) — A lot of solar-grade polysilicon feedstock received from procurement, tracked through QA validation and consumption.
- `IngotWaferBatch` (PK: `entityId`) — A batch of silicon ingots pulled and sliced into wafers, tracked through the ingot-wafer cell state machine.
- `CellProcessRun` (PK: `entityId`) — A single run of the cell process state machine converting wafers into finished solar cells.
- `ModuleAssemblyBatch` (PK: `entityId`) — A batch of PV modules assembled from finished cells, tracked through the module assembly state machine.
- `PanelLoadSchedule` (PK: `entityId`) — A scheduled loading operation for finished PV modules onto transport pallets or containers.
- `OutboundLogisticsOrder` (PK: `entityId`) — An outbound logistics order for shipping finished PV modules to the installation site (hikari actor).

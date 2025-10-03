import { MatrixEarningsDetailed as MatrixEarningsDetailedEvent } from "../generated/Matrix01/Matrix";
import { MatrixEarning } from "../generated/schema";

export function handleMatrixEarningsDetailed(event: MatrixEarningsDetailedEvent): void {
  const id = event.transaction.hash.toHex() + "-" + event.logIndex.toString();

  let e = new MatrixEarning(id);
  e.contract = event.address;
  e.txHash = event.transaction.hash;
  e.blockNumber = event.block.number;
  e.blockTimestamp = event.block.timestamp;

  // ИМЕНОВАННЫЕ параметры (из ABI)
  e.matrixId = event.params.matrixId; // BigInt
  e.owner = event.params.owner; // Bytes
  e.slot = event.params.slot; // i32 (uint8)
  e.amount = event.params.amount; // BigInt

  e.save();
}

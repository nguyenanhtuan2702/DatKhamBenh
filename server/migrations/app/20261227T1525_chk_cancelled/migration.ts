#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/6dd97d71c9b62a0ad4bdeafa6a5ba8c5c6ab4f77aecab0f4be7b11713df14d88/contract';
import endContract from '../../snapshots/6dd97d71c9b62a0ad4bdeafa6a5ba8c5c6ab4f77aecab0f4be7b11713df14d88/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/9daef1c84f8bd6170e1eca48f047c1d280e899faac05407cc2a8d0b4510e0ae9/contract';
import startContract from '../../snapshots/9daef1c84f8bd6170e1eca48f047c1d280e899faac05407cc2a8d0b4510e0ae9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addCheckConstraint({
        schema: 'public',
        table: 'appointments',
        constraint: 'chk_cancelled_releases_slot_1c766ba4',
        expression: sql`status <> 'CANCELLED' OR holds_slot = false`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

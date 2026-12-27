#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/9daef1c84f8bd6170e1eca48f047c1d280e899faac05407cc2a8d0b4510e0ae9/contract';
import endContract from '../../snapshots/9daef1c84f8bd6170e1eca48f047c1d280e899faac05407cc2a8d0b4510e0ae9/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'appointments',
        columns: [
          col('booking_code', 'character varying(12)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 12 } },
          }),
          col('cancelled_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('cancelled_by_id', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('completed_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('confirmed_at', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('confirmed_by_id', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('doctor_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('end_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('guest_name', 'character varying(100)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
          col('guest_phone', 'character varying(15)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 15 } },
          }),
          col('holds_slot', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('needs_extra_fee', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('off_schedule_reason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('patient_id', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('start_at', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('CONFIRMED'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'appointments_status_check_289bbff2',
            sql`"status" IN ('CONFIRMED', 'CANCELLED', 'OFF_SCHEDULE', 'COMPLETED')`,
          ),
          checkExpression('chk_appointment_time_f9e1b2f1', sql`end_at > start_at`),
          checkExpression(
            'chk_patient_or_guest_4915b35a',
            sql`(patient_id IS NOT NULL AND guest_name IS NULL AND guest_phone IS NULL AND booking_code IS NULL) OR (patient_id IS NULL AND guest_name IS NOT NULL AND guest_phone IS NOT NULL AND booking_code IS NOT NULL)`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'blocked_times',
        columns: [
          col('date', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('doctor_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('end_time', 'time(0)', {
            notNull: true,
            codecRef: { codecId: 'pg/time-string@1', typeParams: { precision: 0 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('reason', 'character varying(255)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('start_time', 'time(0)', {
            notNull: true,
            codecRef: { codecId: 'pg/time-string@1', typeParams: { precision: 0 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('chk_blocked_time_702fedbf', sql`end_time > start_time`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'doctors',
        columns: [
          col('bio', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('experience', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('specialty_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('user_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'patients',
        columns: [
          col('date_of_birth', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('phone', 'character varying(15)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 15 } },
          }),
          col('user_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'reviews',
        columns: [
          col('appointment_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('comment', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('rating', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('chk_rating_5123b83d', sql`rating BETWEEN 1 AND 5`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'specialties',
        columns: [
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('is_active', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'users',
        columns: [
          col('created_at', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'character varying(150)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 150 } },
          }),
          col('full_name', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
          col('google_id', 'character varying(255)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('is_active', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('password_hash', 'character varying(100)', {
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
          col('refresh_token_hash', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'users_role_check_a2be600f',
            sql`"role" IN ('PATIENT', 'DOCTOR', 'ADMIN')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'working_schedules',
        columns: [
          col('day_of_week', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('doctor_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('end_time', 'time(0)', {
            notNull: true,
            codecRef: { codecId: 'pg/time-string@1', typeParams: { precision: 0 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('slot_minutes', 'int4', {
            notNull: true,
            default: lit(30),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('start_time', 'time(0)', {
            notNull: true,
            codecRef: { codecId: 'pg/time-string@1', typeParams: { precision: 0 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('chk_day_of_week_270d6122', sql`day_of_week BETWEEN 0 AND 6`),
          checkExpression('chk_schedule_time_702fedbf', sql`end_time > start_time`),
          checkExpression('chk_slot_minutes_dda50af8', sql`slot_minutes > 0`),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'appointments',
        constraint: 'appointments_booking_code_key',
        columns: ['booking_code'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'doctors',
        constraint: 'doctors_user_id_key',
        columns: ['user_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'patients',
        constraint: 'patients_user_id_key',
        columns: ['user_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'reviews',
        constraint: 'reviews_appointment_id_key',
        columns: ['appointment_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'specialties',
        constraint: 'specialties_name_key',
        columns: ['name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'users',
        constraint: 'users_email_key',
        columns: ['email'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'users',
        constraint: 'users_google_id_key',
        columns: ['google_id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'working_schedules',
        constraint: 'working_schedules_doctor_id_day_of_week_start_time_key',
        columns: ['doctor_id', 'day_of_week', 'start_time'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'appointments',
        index: 'appointments_cancelled_by_id_idx_192cdc4a',
        columns: ['cancelled_by_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'appointments',
        index: 'appointments_confirmed_by_id_idx_29e49b9b',
        columns: ['confirmed_by_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'appointments',
        index: 'appointments_doctor_id_idx_273f20d1',
        columns: ['doctor_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'appointments',
        index: 'appointments_doctor_id_start_at_idx_63770220',
        columns: ['doctor_id', 'start_at'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'appointments',
        index: 'appointments_guest_phone_idx_34a152ca',
        columns: ['guest_phone'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'appointments',
        index: 'appointments_patient_id_idx_2f641dda',
        columns: ['patient_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'appointments',
        index: 'uniq_doctor_slot_ec905838',
        columns: ['doctor_id', 'start_at'],
        extras: { where: sql`holds_slot = true`, unique: true },
      }),
      this.createIndex({
        schema: 'public',
        table: 'blocked_times',
        index: 'blocked_times_doctor_id_date_idx_1de128c6',
        columns: ['doctor_id', 'date'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'blocked_times',
        index: 'blocked_times_doctor_id_idx_273f20d1',
        columns: ['doctor_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'doctors',
        index: 'doctors_specialty_id_idx_04170370',
        columns: ['specialty_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'working_schedules',
        index: 'working_schedules_doctor_id_idx_273f20d1',
        columns: ['doctor_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'appointments',
        foreignKey: {
          name: 'appointments_cancelled_by_id_fkey',
          columns: ['cancelled_by_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'appointments',
        foreignKey: {
          name: 'appointments_confirmed_by_id_fkey',
          columns: ['confirmed_by_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'appointments',
        foreignKey: {
          name: 'appointments_doctor_id_fkey',
          columns: ['doctor_id'],
          references: { schema: 'public', table: 'doctors', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'appointments',
        foreignKey: {
          name: 'appointments_patient_id_fkey',
          columns: ['patient_id'],
          references: { schema: 'public', table: 'patients', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'blocked_times',
        foreignKey: {
          name: 'blocked_times_doctor_id_fkey',
          columns: ['doctor_id'],
          references: { schema: 'public', table: 'doctors', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'doctors',
        foreignKey: {
          name: 'doctors_specialty_id_fkey',
          columns: ['specialty_id'],
          references: { schema: 'public', table: 'specialties', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'doctors',
        foreignKey: {
          name: 'doctors_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'patients',
        foreignKey: {
          name: 'patients_user_id_fkey',
          columns: ['user_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'reviews',
        foreignKey: {
          name: 'reviews_appointment_id_fkey',
          columns: ['appointment_id'],
          references: { schema: 'public', table: 'appointments', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'working_schedules',
        foreignKey: {
          name: 'working_schedules_doctor_id_fkey',
          columns: ['doctor_id'],
          references: { schema: 'public', table: 'doctors', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);

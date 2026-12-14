import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    create table goliat_contact_rate (
      identity text not null,
      bucket bigint not null,
      hits integer not null check (hits > 0),
      primary key (identity, bucket)
    );
    create index goliat_contact_rate_bucket_idx on goliat_contact_rate (bucket);
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`drop table goliat_contact_rate;`)
}

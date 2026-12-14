import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_hero_slides_primary_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum_hero_slides_primary_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum_hero_slides_secondary_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum_hero_slides_secondary_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum_hero_slides_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__hero_slides_v_version_primary_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum__hero_slides_v_version_primary_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum__hero_slides_v_version_secondary_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum__hero_slides_v_version_secondary_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum__hero_slides_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__hero_slides_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__services_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_advantages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__advantages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__advantages_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_team_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__team_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__team_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_fleet_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum_fleet_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum_fleet_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__fleet_v_version_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum__fleet_v_version_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum__fleet_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__fleet_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_careers_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__careers_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__careers_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_testimonials_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__testimonials_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__testimonials_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_partners_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__partners_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__partners_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_contact_submissions_source" AS ENUM('main', 'quick');
  CREATE TYPE "public"."enum_contact_submissions_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum_contact_submissions_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_contact_submissions_notification" AS ENUM('pending', 'sent');
  CREATE TYPE "public"."enum_homepage_cta_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum_homepage_cta_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum_homepage_careers_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum_homepage_careers_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum_homepage_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_v_version_cta_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum__homepage_v_version_cta_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum__homepage_v_version_careers_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum__homepage_v_version_careers_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum__homepage_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_header_menu_section" AS ENUM('home', 'partners', 'services', 'advantages', 'about', 'fleet', 'careers', 'reviews', 'contact');
  CREATE TYPE "public"."enum_header_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum_header_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum_header_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__header_v_version_menu_section" AS ENUM('home', 'partners', 'services', 'advantages', 'about', 'fleet', 'careers', 'reviews', 'contact');
  CREATE TYPE "public"."enum__header_v_version_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum__header_v_version_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum__header_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__header_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_footer_menu_section" AS ENUM('home', 'partners', 'services', 'advantages', 'about', 'fleet', 'careers', 'reviews', 'contact');
  CREATE TYPE "public"."enum_footer_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum_footer_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum_footer_credit_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum_footer_credit_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum_footer_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__footer_v_version_menu_section" AS ENUM('home', 'partners', 'services', 'advantages', 'about', 'fleet', 'careers', 'reviews', 'contact');
  CREATE TYPE "public"."enum__footer_v_version_action_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum__footer_v_version_action_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum__footer_v_version_credit_mode" AS ENUM('link', 'popup');
  CREATE TYPE "public"."enum__footer_v_version_credit_topic" AS ENUM('quote', 'partnership', 'careers', 'other');
  CREATE TYPE "public"."enum__footer_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__footer_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_company_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__company_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__company_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_contact_settings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_settings_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_settings_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TYPE "public"."enum_seo_settings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__seo_settings_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__seo_settings_v_published_locale" AS ENUM('pl', 'uk', 'en');
  CREATE TABLE "hero_slides" (
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "order" numeric DEFAULT 0,
    "review_note" varchar,
    "source_key" varchar,
    "image_id" integer,
    "primary_mode" "enum_hero_slides_primary_mode" DEFAULT 'link',
    "primary_topic" "enum_hero_slides_primary_topic",
    "secondary_mode" "enum_hero_slides_secondary_mode" DEFAULT 'link',
    "secondary_topic" "enum_hero_slides_secondary_topic",
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_hero_slides_status" DEFAULT 'draft'
  );

  CREATE TABLE "hero_slides_locales" (
    "title" varchar,
    "eyebrow" varchar,
    "description" varchar,
    "primary_label" varchar,
    "primary_href" varchar,
    "secondary_label" varchar,
    "secondary_href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_hero_slides_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_enabled" boolean DEFAULT true,
    "version_order" numeric DEFAULT 0,
    "version_review_note" varchar,
    "version_source_key" varchar,
    "version_image_id" integer,
    "version_primary_mode" "enum__hero_slides_v_version_primary_mode" DEFAULT 'link',
    "version_primary_topic" "enum__hero_slides_v_version_primary_topic",
    "version_secondary_mode" "enum__hero_slides_v_version_secondary_mode" DEFAULT 'link',
    "version_secondary_topic" "enum__hero_slides_v_version_secondary_topic",
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__hero_slides_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__hero_slides_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_hero_slides_v_locales" (
    "version_title" varchar,
    "version_eyebrow" varchar,
    "version_description" varchar,
    "version_primary_label" varchar,
    "version_primary_href" varchar,
    "version_secondary_label" varchar,
    "version_secondary_href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "services" (
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "order" numeric DEFAULT 0,
    "review_note" varchar,
    "source_key" varchar,
    "image_id" integer,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_services_status" DEFAULT 'draft'
  );

  CREATE TABLE "services_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_services_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_enabled" boolean DEFAULT true,
    "version_order" numeric DEFAULT 0,
    "version_review_note" varchar,
    "version_source_key" varchar,
    "version_image_id" integer,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__services_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__services_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_services_v_locales" (
    "version_title" varchar,
    "version_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "advantages" (
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "order" numeric DEFAULT 0,
    "review_note" varchar,
    "source_key" varchar,
    "image_id" integer,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_advantages_status" DEFAULT 'draft'
  );

  CREATE TABLE "advantages_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_advantages_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_enabled" boolean DEFAULT true,
    "version_order" numeric DEFAULT 0,
    "version_review_note" varchar,
    "version_source_key" varchar,
    "version_image_id" integer,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__advantages_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__advantages_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_advantages_v_locales" (
    "version_title" varchar,
    "version_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "team" (
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "order" numeric DEFAULT 0,
    "review_note" varchar,
    "source_key" varchar,
    "title" varchar,
    "image_id" integer,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_team_status" DEFAULT 'draft'
  );

  CREATE TABLE "team_locales" (
    "position" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_team_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_enabled" boolean DEFAULT true,
    "version_order" numeric DEFAULT 0,
    "version_review_note" varchar,
    "version_source_key" varchar,
    "version_title" varchar,
    "version_image_id" integer,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__team_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__team_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_team_v_locales" (
    "version_position" varchar,
    "version_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "fleet_specs" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "fleet_specs_locales" (
    "label" varchar,
    "value" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "fleet" (
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "order" numeric DEFAULT 0,
    "review_note" varchar,
    "source_key" varchar,
    "image_id" integer,
    "action_mode" "enum_fleet_action_mode" DEFAULT 'link',
    "action_topic" "enum_fleet_action_topic",
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_fleet_status" DEFAULT 'draft'
  );

  CREATE TABLE "fleet_locales" (
    "title" varchar,
    "eyebrow" varchar,
    "description" varchar,
    "action_label" varchar,
    "action_href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_fleet_v_version_specs" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_fleet_v_version_specs_locales" (
    "label" varchar,
    "value" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_fleet_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_enabled" boolean DEFAULT true,
    "version_order" numeric DEFAULT 0,
    "version_review_note" varchar,
    "version_source_key" varchar,
    "version_image_id" integer,
    "version_action_mode" "enum__fleet_v_version_action_mode" DEFAULT 'link',
    "version_action_topic" "enum__fleet_v_version_action_topic",
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__fleet_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__fleet_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_fleet_v_locales" (
    "version_title" varchar,
    "version_eyebrow" varchar,
    "version_description" varchar,
    "version_action_label" varchar,
    "version_action_href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "careers" (
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "order" numeric DEFAULT 0,
    "review_note" varchar,
    "source_key" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_careers_status" DEFAULT 'draft'
  );

  CREATE TABLE "careers_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_careers_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_enabled" boolean DEFAULT true,
    "version_order" numeric DEFAULT 0,
    "version_review_note" varchar,
    "version_source_key" varchar,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__careers_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__careers_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_careers_v_locales" (
    "version_title" varchar,
    "version_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "testimonials" (
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "order" numeric DEFAULT 0,
    "review_note" varchar,
    "source_key" varchar,
    "title" varchar,
    "image_id" integer,
    "verified" boolean DEFAULT false,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_testimonials_status" DEFAULT 'draft'
  );

  CREATE TABLE "testimonials_locales" (
    "company" varchar,
    "quote" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_testimonials_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_enabled" boolean DEFAULT true,
    "version_order" numeric DEFAULT 0,
    "version_review_note" varchar,
    "version_source_key" varchar,
    "version_title" varchar,
    "version_image_id" integer,
    "version_verified" boolean DEFAULT false,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__testimonials_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__testimonials_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_testimonials_v_locales" (
    "version_company" varchar,
    "version_quote" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "partners" (
    "id" serial PRIMARY KEY NOT NULL,
    "enabled" boolean DEFAULT true,
    "order" numeric DEFAULT 0,
    "review_note" varchar,
    "source_key" varchar,
    "image_id" integer,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_partners_status" DEFAULT 'draft'
  );

  CREATE TABLE "partners_locales" (
    "title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_partners_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_enabled" boolean DEFAULT true,
    "version_order" numeric DEFAULT 0,
    "version_review_note" varchar,
    "version_source_key" varchar,
    "version_image_id" integer,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__partners_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__partners_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_partners_v_locales" (
    "version_title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "media" (
    "id" serial PRIMARY KEY NOT NULL,
    "bundled_name" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "url" varchar,
    "thumbnail_u_r_l" varchar,
    "filename" varchar,
    "mime_type" varchar,
    "filesize" numeric,
    "width" numeric,
    "height" numeric,
    "focal_x" numeric,
    "focal_y" numeric
  );

  CREATE TABLE "media_locales" (
    "alt" varchar NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "users_sessions" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "created_at" timestamp(3) with time zone,
    "expires_at" timestamp(3) with time zone NOT NULL
  );

  CREATE TABLE "users" (
    "id" serial PRIMARY KEY NOT NULL,
    "role" "enum_users_role" DEFAULT 'editor' NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "email" varchar NOT NULL,
    "reset_password_token" varchar,
    "reset_password_expiration" timestamp(3) with time zone,
    "salt" varchar,
    "hash" varchar,
    "reset_password_requested_at" timestamp(3) with time zone,
    "login_attempts" numeric DEFAULT 0,
    "lock_until" timestamp(3) with time zone
  );

  CREATE TABLE "contact_submissions" (
    "id" serial PRIMARY KEY NOT NULL,
    "source" "enum_contact_submissions_source" NOT NULL,
    "name" varchar,
    "email" varchar,
    "phone" varchar,
    "topic" "enum_contact_submissions_topic" NOT NULL,
    "message" varchar,
    "locale" "enum_contact_submissions_locale" NOT NULL,
    "consent_at" timestamp(3) with time zone NOT NULL,
    "policy_version" varchar NOT NULL,
    "notification" "enum_contact_submissions_notification" DEFAULT 'pending' NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_kv" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar NOT NULL,
    "data" jsonb NOT NULL
  );

  CREATE TABLE "payload_locked_documents" (
    "id" serial PRIMARY KEY NOT NULL,
    "global_slug" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_locked_documents_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "hero_slides_id" integer,
    "services_id" integer,
    "advantages_id" integer,
    "team_id" integer,
    "fleet_id" integer,
    "careers_id" integer,
    "testimonials_id" integer,
    "partners_id" integer,
    "media_id" integer,
    "users_id" integer,
    "contact_submissions_id" integer
  );

  CREATE TABLE "payload_preferences" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar,
    "value" jsonb,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_preferences_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "users_id" integer
  );

  CREATE TABLE "payload_migrations" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "batch" numeric,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "homepage" (
    "id" serial PRIMARY KEY NOT NULL,
    "hero_enabled" boolean DEFAULT true,
    "partners_enabled" boolean DEFAULT true,
    "services_enabled" boolean DEFAULT true,
    "advantages_enabled" boolean DEFAULT true,
    "about_enabled" boolean DEFAULT true,
    "team_enabled" boolean DEFAULT true,
    "cta_enabled" boolean DEFAULT true,
    "cta_image_id" integer,
    "cta_action_mode" "enum_homepage_cta_action_mode" DEFAULT 'link',
    "cta_action_topic" "enum_homepage_cta_action_topic",
    "fleet_enabled" boolean DEFAULT true,
    "careers_enabled" boolean DEFAULT true,
    "careers_action_mode" "enum_homepage_careers_action_mode" DEFAULT 'link',
    "careers_action_topic" "enum_homepage_careers_action_topic",
    "reviews_enabled" boolean DEFAULT true,
    "contact_enabled" boolean DEFAULT true,
    "_status" "enum_homepage_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "homepage_locales" (
    "hero_eyebrow" varchar,
    "hero_title" varchar,
    "hero_description" varchar,
    "partners_eyebrow" varchar,
    "partners_title" varchar,
    "partners_description" varchar,
    "services_eyebrow" varchar,
    "services_title" varchar,
    "services_description" varchar,
    "advantages_eyebrow" varchar,
    "advantages_title" varchar,
    "advantages_description" varchar,
    "about_eyebrow" varchar,
    "about_title" varchar,
    "about_description" varchar,
    "about_body" jsonb,
    "team_eyebrow" varchar,
    "team_title" varchar,
    "team_description" varchar,
    "cta_eyebrow" varchar,
    "cta_title" varchar,
    "cta_description" varchar,
    "cta_action_label" varchar,
    "cta_action_href" varchar,
    "fleet_eyebrow" varchar,
    "fleet_title" varchar,
    "fleet_description" varchar,
    "careers_eyebrow" varchar,
    "careers_title" varchar,
    "careers_description" varchar,
    "careers_areas" varchar,
    "careers_note" varchar,
    "careers_action_label" varchar,
    "careers_action_href" varchar,
    "reviews_eyebrow" varchar,
    "reviews_title" varchar,
    "reviews_description" varchar,
    "contact_eyebrow" varchar,
    "contact_title" varchar,
    "contact_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_hero_enabled" boolean DEFAULT true,
    "version_partners_enabled" boolean DEFAULT true,
    "version_services_enabled" boolean DEFAULT true,
    "version_advantages_enabled" boolean DEFAULT true,
    "version_about_enabled" boolean DEFAULT true,
    "version_team_enabled" boolean DEFAULT true,
    "version_cta_enabled" boolean DEFAULT true,
    "version_cta_image_id" integer,
    "version_cta_action_mode" "enum__homepage_v_version_cta_action_mode" DEFAULT 'link',
    "version_cta_action_topic" "enum__homepage_v_version_cta_action_topic",
    "version_fleet_enabled" boolean DEFAULT true,
    "version_careers_enabled" boolean DEFAULT true,
    "version_careers_action_mode" "enum__homepage_v_version_careers_action_mode" DEFAULT 'link',
    "version_careers_action_topic" "enum__homepage_v_version_careers_action_topic",
    "version_reviews_enabled" boolean DEFAULT true,
    "version_contact_enabled" boolean DEFAULT true,
    "version__status" "enum__homepage_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__homepage_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_homepage_v_locales" (
    "version_hero_eyebrow" varchar,
    "version_hero_title" varchar,
    "version_hero_description" varchar,
    "version_partners_eyebrow" varchar,
    "version_partners_title" varchar,
    "version_partners_description" varchar,
    "version_services_eyebrow" varchar,
    "version_services_title" varchar,
    "version_services_description" varchar,
    "version_advantages_eyebrow" varchar,
    "version_advantages_title" varchar,
    "version_advantages_description" varchar,
    "version_about_eyebrow" varchar,
    "version_about_title" varchar,
    "version_about_description" varchar,
    "version_about_body" jsonb,
    "version_team_eyebrow" varchar,
    "version_team_title" varchar,
    "version_team_description" varchar,
    "version_cta_eyebrow" varchar,
    "version_cta_title" varchar,
    "version_cta_description" varchar,
    "version_cta_action_label" varchar,
    "version_cta_action_href" varchar,
    "version_fleet_eyebrow" varchar,
    "version_fleet_title" varchar,
    "version_fleet_description" varchar,
    "version_careers_eyebrow" varchar,
    "version_careers_title" varchar,
    "version_careers_description" varchar,
    "version_careers_areas" varchar,
    "version_careers_note" varchar,
    "version_careers_action_label" varchar,
    "version_careers_action_href" varchar,
    "version_reviews_eyebrow" varchar,
    "version_reviews_title" varchar,
    "version_reviews_description" varchar,
    "version_contact_eyebrow" varchar,
    "version_contact_title" varchar,
    "version_contact_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "header_menu" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "section" "enum_header_menu_section"
  );

  CREATE TABLE "header_menu_locales" (
    "label" varchar,
    "href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "header" (
    "id" serial PRIMARY KEY NOT NULL,
    "logo_id" integer,
    "action_mode" "enum_header_action_mode" DEFAULT 'link',
    "action_topic" "enum_header_action_topic",
    "_status" "enum_header_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "header_locales" (
    "action_label" varchar,
    "action_href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_header_v_version_menu" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "section" "enum__header_v_version_menu_section",
    "_uuid" varchar
  );

  CREATE TABLE "_header_v_version_menu_locales" (
    "label" varchar,
    "href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_header_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_logo_id" integer,
    "version_action_mode" "enum__header_v_version_action_mode" DEFAULT 'link',
    "version_action_topic" "enum__header_v_version_action_topic",
    "version__status" "enum__header_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__header_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_header_v_locales" (
    "version_action_label" varchar,
    "version_action_href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "footer_menu" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "section" "enum_footer_menu_section"
  );

  CREATE TABLE "footer_menu_locales" (
    "label" varchar,
    "href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "footer" (
    "id" serial PRIMARY KEY NOT NULL,
    "action_mode" "enum_footer_action_mode" DEFAULT 'link',
    "action_topic" "enum_footer_action_topic",
    "credit_mode" "enum_footer_credit_mode" DEFAULT 'link',
    "credit_topic" "enum_footer_credit_topic",
    "_status" "enum_footer_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "footer_locales" (
    "description" varchar,
    "menu_title" varchar,
    "contact_title" varchar,
    "cta_title" varchar,
    "cta_description" varchar,
    "action_label" varchar,
    "action_href" varchar,
    "copyright" varchar,
    "back_to_top" varchar,
    "credit_label" varchar,
    "credit_href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_footer_v_version_menu" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "section" "enum__footer_v_version_menu_section",
    "_uuid" varchar
  );

  CREATE TABLE "_footer_v_version_menu_locales" (
    "label" varchar,
    "href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_footer_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_action_mode" "enum__footer_v_version_action_mode" DEFAULT 'link',
    "version_action_topic" "enum__footer_v_version_action_topic",
    "version_credit_mode" "enum__footer_v_version_credit_mode" DEFAULT 'link',
    "version_credit_topic" "enum__footer_v_version_credit_topic",
    "version__status" "enum__footer_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__footer_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_footer_v_locales" (
    "version_description" varchar,
    "version_menu_title" varchar,
    "version_contact_title" varchar,
    "version_cta_title" varchar,
    "version_cta_description" varchar,
    "version_action_label" varchar,
    "version_action_href" varchar,
    "version_copyright" varchar,
    "version_back_to_top" varchar,
    "version_credit_label" varchar,
    "version_credit_href" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "company" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "email" varchar,
    "phone" varchar,
    "address" varchar,
    "nip" varchar,
    "regon" varchar,
    "review_note" varchar,
    "facebook" varchar,
    "instagram" varchar,
    "linkedin" varchar,
    "_status" "enum_company_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "_company_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_name" varchar,
    "version_email" varchar,
    "version_phone" varchar,
    "version_address" varchar,
    "version_nip" varchar,
    "version_regon" varchar,
    "version_review_note" varchar,
    "version_facebook" varchar,
    "version_instagram" varchar,
    "version_linkedin" varchar,
    "version__status" "enum__company_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__company_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "contact_settings" (
    "id" serial PRIMARY KEY NOT NULL,
    "main_enabled" boolean DEFAULT false,
    "quick_enabled" boolean DEFAULT false,
    "policy_version" varchar,
    "recipient" varchar,
    "retention_days" numeric DEFAULT 90,
    "_status" "enum_contact_settings_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "contact_settings_locales" (
    "quick_eyebrow" varchar,
    "quick_title" varchar,
    "quick_description" varchar,
    "quick_note" varchar,
    "quick_submit" varchar,
    "form_name" varchar,
    "form_name_placeholder" varchar,
    "form_email" varchar,
    "form_email_placeholder" varchar,
    "form_phone" varchar,
    "form_phone_placeholder" varchar,
    "form_quick_phone_placeholder" varchar,
    "form_topic" varchar,
    "form_topics_quote" varchar,
    "form_topics_partnership" varchar,
    "form_topics_careers" varchar,
    "form_topics_other" varchar,
    "form_message" varchar,
    "form_message_placeholder" varchar,
    "form_submit" varchar,
    "form_success" varchar,
    "consent_label" varchar,
    "privacy_title" varchar,
    "privacy_policy" jsonb,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_contact_settings_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_main_enabled" boolean DEFAULT false,
    "version_quick_enabled" boolean DEFAULT false,
    "version_policy_version" varchar,
    "version_recipient" varchar,
    "version_retention_days" numeric DEFAULT 90,
    "version__status" "enum__contact_settings_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__contact_settings_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_contact_settings_v_locales" (
    "version_quick_eyebrow" varchar,
    "version_quick_title" varchar,
    "version_quick_description" varchar,
    "version_quick_note" varchar,
    "version_quick_submit" varchar,
    "version_form_name" varchar,
    "version_form_name_placeholder" varchar,
    "version_form_email" varchar,
    "version_form_email_placeholder" varchar,
    "version_form_phone" varchar,
    "version_form_phone_placeholder" varchar,
    "version_form_quick_phone_placeholder" varchar,
    "version_form_topic" varchar,
    "version_form_topics_quote" varchar,
    "version_form_topics_partnership" varchar,
    "version_form_topics_careers" varchar,
    "version_form_topics_other" varchar,
    "version_form_message" varchar,
    "version_form_message_placeholder" varchar,
    "version_form_submit" varchar,
    "version_form_success" varchar,
    "version_consent_label" varchar,
    "version_privacy_title" varchar,
    "version_privacy_policy" jsonb,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "seo_settings" (
    "id" serial PRIMARY KEY NOT NULL,
    "meta_image_id" integer,
    "_status" "enum_seo_settings_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "seo_settings_locales" (
    "social_title" varchar,
    "social_description" varchar,
    "meta_title" varchar,
    "meta_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_seo_settings_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_meta_image_id" integer,
    "version__status" "enum__seo_settings_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__seo_settings_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_seo_settings_v_locales" (
    "version_social_title" varchar,
    "version_social_description" varchar,
    "version_meta_title" varchar,
    "version_meta_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  ALTER TABLE "hero_slides" ADD CONSTRAINT "hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hero_slides_locales" ADD CONSTRAINT "hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hero_slides_v" ADD CONSTRAINT "_hero_slides_v_parent_id_hero_slides_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."hero_slides"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hero_slides_v" ADD CONSTRAINT "_hero_slides_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hero_slides_v_locales" ADD CONSTRAINT "_hero_slides_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_hero_slides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_locales" ADD CONSTRAINT "_services_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "advantages" ADD CONSTRAINT "advantages_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "advantages_locales" ADD CONSTRAINT "advantages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."advantages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_advantages_v" ADD CONSTRAINT "_advantages_v_parent_id_advantages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."advantages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_advantages_v" ADD CONSTRAINT "_advantages_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_advantages_v_locales" ADD CONSTRAINT "_advantages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_advantages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team" ADD CONSTRAINT "team_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_locales" ADD CONSTRAINT "team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_v" ADD CONSTRAINT "_team_v_parent_id_team_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_v" ADD CONSTRAINT "_team_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_v_locales" ADD CONSTRAINT "_team_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fleet_specs" ADD CONSTRAINT "fleet_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fleet"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fleet_specs_locales" ADD CONSTRAINT "fleet_specs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fleet_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fleet" ADD CONSTRAINT "fleet_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fleet_locales" ADD CONSTRAINT "fleet_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fleet"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fleet_v_version_specs" ADD CONSTRAINT "_fleet_v_version_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fleet_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fleet_v_version_specs_locales" ADD CONSTRAINT "_fleet_v_version_specs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fleet_v_version_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fleet_v" ADD CONSTRAINT "_fleet_v_parent_id_fleet_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."fleet"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_fleet_v" ADD CONSTRAINT "_fleet_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_fleet_v_locales" ADD CONSTRAINT "_fleet_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fleet_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_locales" ADD CONSTRAINT "careers_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."careers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_careers_v" ADD CONSTRAINT "_careers_v_parent_id_careers_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."careers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_careers_v_locales" ADD CONSTRAINT "_careers_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_careers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials_locales" ADD CONSTRAINT "testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_parent_id_testimonials_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v_locales" ADD CONSTRAINT "_testimonials_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_testimonials_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "partners" ADD CONSTRAINT "partners_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "partners_locales" ADD CONSTRAINT "partners_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_partners_v" ADD CONSTRAINT "_partners_v_parent_id_partners_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."partners"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_partners_v" ADD CONSTRAINT "_partners_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_partners_v_locales" ADD CONSTRAINT "_partners_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_partners_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_hero_slides_fk" FOREIGN KEY ("hero_slides_id") REFERENCES "public"."hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_advantages_fk" FOREIGN KEY ("advantages_id") REFERENCES "public"."advantages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_fleet_fk" FOREIGN KEY ("fleet_id") REFERENCES "public"."fleet"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_careers_fk" FOREIGN KEY ("careers_id") REFERENCES "public"."careers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contact_submissions_fk" FOREIGN KEY ("contact_submissions_id") REFERENCES "public"."contact_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage" ADD CONSTRAINT "homepage_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_locales" ADD CONSTRAINT "homepage_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v" ADD CONSTRAINT "_homepage_v_version_cta_image_id_media_id_fk" FOREIGN KEY ("version_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_locales" ADD CONSTRAINT "_homepage_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_menu" ADD CONSTRAINT "header_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_menu_locales" ADD CONSTRAINT "header_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_locales" ADD CONSTRAINT "header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_menu" ADD CONSTRAINT "_header_v_version_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_menu_locales" ADD CONSTRAINT "_header_v_version_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v_version_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v" ADD CONSTRAINT "_header_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_header_v_locales" ADD CONSTRAINT "_header_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_menu" ADD CONSTRAINT "footer_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_menu_locales" ADD CONSTRAINT "footer_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_menu" ADD CONSTRAINT "_footer_v_version_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_menu_locales" ADD CONSTRAINT "_footer_v_version_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_locales" ADD CONSTRAINT "_footer_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_settings_locales" ADD CONSTRAINT "contact_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_settings_v_locales" ADD CONSTRAINT "_contact_settings_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_settings" ADD CONSTRAINT "seo_settings_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_settings_locales" ADD CONSTRAINT "seo_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."seo_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_seo_settings_v" ADD CONSTRAINT "_seo_settings_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_seo_settings_v_locales" ADD CONSTRAINT "_seo_settings_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_seo_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "hero_slides_source_key_idx" ON "hero_slides" USING btree ("source_key");
  CREATE INDEX "hero_slides_image_idx" ON "hero_slides" USING btree ("image_id");
  CREATE INDEX "hero_slides_updated_at_idx" ON "hero_slides" USING btree ("updated_at");
  CREATE INDEX "hero_slides_created_at_idx" ON "hero_slides" USING btree ("created_at");
  CREATE INDEX "hero_slides__status_idx" ON "hero_slides" USING btree ("_status");
  CREATE UNIQUE INDEX "hero_slides_locales_locale_parent_id_unique" ON "hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "hero_slides_locales_parent_id_idx" ON "hero_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "_hero_slides_v_parent_idx" ON "_hero_slides_v" USING btree ("parent_id");
  CREATE INDEX "_hero_slides_v_version_version_source_key_idx" ON "_hero_slides_v" USING btree ("version_source_key");
  CREATE INDEX "_hero_slides_v_version_version_image_idx" ON "_hero_slides_v" USING btree ("version_image_id");
  CREATE INDEX "_hero_slides_v_version_version_updated_at_idx" ON "_hero_slides_v" USING btree ("version_updated_at");
  CREATE INDEX "_hero_slides_v_version_version_created_at_idx" ON "_hero_slides_v" USING btree ("version_created_at");
  CREATE INDEX "_hero_slides_v_version_version__status_idx" ON "_hero_slides_v" USING btree ("version__status");
  CREATE INDEX "_hero_slides_v_created_at_idx" ON "_hero_slides_v" USING btree ("created_at");
  CREATE INDEX "_hero_slides_v_updated_at_idx" ON "_hero_slides_v" USING btree ("updated_at");
  CREATE INDEX "_hero_slides_v_snapshot_idx" ON "_hero_slides_v" USING btree ("snapshot");
  CREATE INDEX "_hero_slides_v_published_locale_idx" ON "_hero_slides_v" USING btree ("published_locale");
  CREATE INDEX "_hero_slides_v_latest_idx" ON "_hero_slides_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_hero_slides_v_locales_locale_parent_id_unique" ON "_hero_slides_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_hero_slides_v_locales_parent_id_idx" ON "_hero_slides_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_source_key_idx" ON "services" USING btree ("source_key");
  CREATE INDEX "services_image_idx" ON "services" USING btree ("image_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "services" USING btree ("_status");
  CREATE UNIQUE INDEX "services_locales_locale_parent_id_unique" ON "services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_locales_parent_id_idx" ON "services_locales" USING btree ("_parent_id");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_source_key_idx" ON "_services_v" USING btree ("version_source_key");
  CREATE INDEX "_services_v_version_version_image_idx" ON "_services_v" USING btree ("version_image_id");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_snapshot_idx" ON "_services_v" USING btree ("snapshot");
  CREATE INDEX "_services_v_published_locale_idx" ON "_services_v" USING btree ("published_locale");
  CREATE INDEX "_services_v_latest_idx" ON "_services_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_services_v_locales_locale_parent_id_unique" ON "_services_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_locales_parent_id_idx" ON "_services_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "advantages_source_key_idx" ON "advantages" USING btree ("source_key");
  CREATE INDEX "advantages_image_idx" ON "advantages" USING btree ("image_id");
  CREATE INDEX "advantages_updated_at_idx" ON "advantages" USING btree ("updated_at");
  CREATE INDEX "advantages_created_at_idx" ON "advantages" USING btree ("created_at");
  CREATE INDEX "advantages__status_idx" ON "advantages" USING btree ("_status");
  CREATE UNIQUE INDEX "advantages_locales_locale_parent_id_unique" ON "advantages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "advantages_locales_parent_id_idx" ON "advantages_locales" USING btree ("_parent_id");
  CREATE INDEX "_advantages_v_parent_idx" ON "_advantages_v" USING btree ("parent_id");
  CREATE INDEX "_advantages_v_version_version_source_key_idx" ON "_advantages_v" USING btree ("version_source_key");
  CREATE INDEX "_advantages_v_version_version_image_idx" ON "_advantages_v" USING btree ("version_image_id");
  CREATE INDEX "_advantages_v_version_version_updated_at_idx" ON "_advantages_v" USING btree ("version_updated_at");
  CREATE INDEX "_advantages_v_version_version_created_at_idx" ON "_advantages_v" USING btree ("version_created_at");
  CREATE INDEX "_advantages_v_version_version__status_idx" ON "_advantages_v" USING btree ("version__status");
  CREATE INDEX "_advantages_v_created_at_idx" ON "_advantages_v" USING btree ("created_at");
  CREATE INDEX "_advantages_v_updated_at_idx" ON "_advantages_v" USING btree ("updated_at");
  CREATE INDEX "_advantages_v_snapshot_idx" ON "_advantages_v" USING btree ("snapshot");
  CREATE INDEX "_advantages_v_published_locale_idx" ON "_advantages_v" USING btree ("published_locale");
  CREATE INDEX "_advantages_v_latest_idx" ON "_advantages_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_advantages_v_locales_locale_parent_id_unique" ON "_advantages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_advantages_v_locales_parent_id_idx" ON "_advantages_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "team_source_key_idx" ON "team" USING btree ("source_key");
  CREATE INDEX "team_image_idx" ON "team" USING btree ("image_id");
  CREATE INDEX "team_updated_at_idx" ON "team" USING btree ("updated_at");
  CREATE INDEX "team_created_at_idx" ON "team" USING btree ("created_at");
  CREATE INDEX "team__status_idx" ON "team" USING btree ("_status");
  CREATE UNIQUE INDEX "team_locales_locale_parent_id_unique" ON "team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "team_locales_parent_id_idx" ON "team_locales" USING btree ("_parent_id");
  CREATE INDEX "_team_v_parent_idx" ON "_team_v" USING btree ("parent_id");
  CREATE INDEX "_team_v_version_version_source_key_idx" ON "_team_v" USING btree ("version_source_key");
  CREATE INDEX "_team_v_version_version_image_idx" ON "_team_v" USING btree ("version_image_id");
  CREATE INDEX "_team_v_version_version_updated_at_idx" ON "_team_v" USING btree ("version_updated_at");
  CREATE INDEX "_team_v_version_version_created_at_idx" ON "_team_v" USING btree ("version_created_at");
  CREATE INDEX "_team_v_version_version__status_idx" ON "_team_v" USING btree ("version__status");
  CREATE INDEX "_team_v_created_at_idx" ON "_team_v" USING btree ("created_at");
  CREATE INDEX "_team_v_updated_at_idx" ON "_team_v" USING btree ("updated_at");
  CREATE INDEX "_team_v_snapshot_idx" ON "_team_v" USING btree ("snapshot");
  CREATE INDEX "_team_v_published_locale_idx" ON "_team_v" USING btree ("published_locale");
  CREATE INDEX "_team_v_latest_idx" ON "_team_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_team_v_locales_locale_parent_id_unique" ON "_team_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_team_v_locales_parent_id_idx" ON "_team_v_locales" USING btree ("_parent_id");
  CREATE INDEX "fleet_specs_order_idx" ON "fleet_specs" USING btree ("_order");
  CREATE INDEX "fleet_specs_parent_id_idx" ON "fleet_specs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "fleet_specs_locales_locale_parent_id_unique" ON "fleet_specs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fleet_specs_locales_parent_id_idx" ON "fleet_specs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "fleet_source_key_idx" ON "fleet" USING btree ("source_key");
  CREATE INDEX "fleet_image_idx" ON "fleet" USING btree ("image_id");
  CREATE INDEX "fleet_updated_at_idx" ON "fleet" USING btree ("updated_at");
  CREATE INDEX "fleet_created_at_idx" ON "fleet" USING btree ("created_at");
  CREATE INDEX "fleet__status_idx" ON "fleet" USING btree ("_status");
  CREATE UNIQUE INDEX "fleet_locales_locale_parent_id_unique" ON "fleet_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fleet_locales_parent_id_idx" ON "fleet_locales" USING btree ("_parent_id");
  CREATE INDEX "_fleet_v_version_specs_order_idx" ON "_fleet_v_version_specs" USING btree ("_order");
  CREATE INDEX "_fleet_v_version_specs_parent_id_idx" ON "_fleet_v_version_specs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_fleet_v_version_specs_locales_locale_parent_id_unique" ON "_fleet_v_version_specs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_fleet_v_version_specs_locales_parent_id_idx" ON "_fleet_v_version_specs_locales" USING btree ("_parent_id");
  CREATE INDEX "_fleet_v_parent_idx" ON "_fleet_v" USING btree ("parent_id");
  CREATE INDEX "_fleet_v_version_version_source_key_idx" ON "_fleet_v" USING btree ("version_source_key");
  CREATE INDEX "_fleet_v_version_version_image_idx" ON "_fleet_v" USING btree ("version_image_id");
  CREATE INDEX "_fleet_v_version_version_updated_at_idx" ON "_fleet_v" USING btree ("version_updated_at");
  CREATE INDEX "_fleet_v_version_version_created_at_idx" ON "_fleet_v" USING btree ("version_created_at");
  CREATE INDEX "_fleet_v_version_version__status_idx" ON "_fleet_v" USING btree ("version__status");
  CREATE INDEX "_fleet_v_created_at_idx" ON "_fleet_v" USING btree ("created_at");
  CREATE INDEX "_fleet_v_updated_at_idx" ON "_fleet_v" USING btree ("updated_at");
  CREATE INDEX "_fleet_v_snapshot_idx" ON "_fleet_v" USING btree ("snapshot");
  CREATE INDEX "_fleet_v_published_locale_idx" ON "_fleet_v" USING btree ("published_locale");
  CREATE INDEX "_fleet_v_latest_idx" ON "_fleet_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_fleet_v_locales_locale_parent_id_unique" ON "_fleet_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_fleet_v_locales_parent_id_idx" ON "_fleet_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "careers_source_key_idx" ON "careers" USING btree ("source_key");
  CREATE INDEX "careers_updated_at_idx" ON "careers" USING btree ("updated_at");
  CREATE INDEX "careers_created_at_idx" ON "careers" USING btree ("created_at");
  CREATE INDEX "careers__status_idx" ON "careers" USING btree ("_status");
  CREATE UNIQUE INDEX "careers_locales_locale_parent_id_unique" ON "careers_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "careers_locales_parent_id_idx" ON "careers_locales" USING btree ("_parent_id");
  CREATE INDEX "_careers_v_parent_idx" ON "_careers_v" USING btree ("parent_id");
  CREATE INDEX "_careers_v_version_version_source_key_idx" ON "_careers_v" USING btree ("version_source_key");
  CREATE INDEX "_careers_v_version_version_updated_at_idx" ON "_careers_v" USING btree ("version_updated_at");
  CREATE INDEX "_careers_v_version_version_created_at_idx" ON "_careers_v" USING btree ("version_created_at");
  CREATE INDEX "_careers_v_version_version__status_idx" ON "_careers_v" USING btree ("version__status");
  CREATE INDEX "_careers_v_created_at_idx" ON "_careers_v" USING btree ("created_at");
  CREATE INDEX "_careers_v_updated_at_idx" ON "_careers_v" USING btree ("updated_at");
  CREATE INDEX "_careers_v_snapshot_idx" ON "_careers_v" USING btree ("snapshot");
  CREATE INDEX "_careers_v_published_locale_idx" ON "_careers_v" USING btree ("published_locale");
  CREATE INDEX "_careers_v_latest_idx" ON "_careers_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_careers_v_locales_locale_parent_id_unique" ON "_careers_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_careers_v_locales_parent_id_idx" ON "_careers_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "testimonials_source_key_idx" ON "testimonials" USING btree ("source_key");
  CREATE INDEX "testimonials_image_idx" ON "testimonials" USING btree ("image_id");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "testimonials__status_idx" ON "testimonials" USING btree ("_status");
  CREATE UNIQUE INDEX "testimonials_locales_locale_parent_id_unique" ON "testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "testimonials_locales_parent_id_idx" ON "testimonials_locales" USING btree ("_parent_id");
  CREATE INDEX "_testimonials_v_parent_idx" ON "_testimonials_v" USING btree ("parent_id");
  CREATE INDEX "_testimonials_v_version_version_source_key_idx" ON "_testimonials_v" USING btree ("version_source_key");
  CREATE INDEX "_testimonials_v_version_version_image_idx" ON "_testimonials_v" USING btree ("version_image_id");
  CREATE INDEX "_testimonials_v_version_version_updated_at_idx" ON "_testimonials_v" USING btree ("version_updated_at");
  CREATE INDEX "_testimonials_v_version_version_created_at_idx" ON "_testimonials_v" USING btree ("version_created_at");
  CREATE INDEX "_testimonials_v_version_version__status_idx" ON "_testimonials_v" USING btree ("version__status");
  CREATE INDEX "_testimonials_v_created_at_idx" ON "_testimonials_v" USING btree ("created_at");
  CREATE INDEX "_testimonials_v_updated_at_idx" ON "_testimonials_v" USING btree ("updated_at");
  CREATE INDEX "_testimonials_v_snapshot_idx" ON "_testimonials_v" USING btree ("snapshot");
  CREATE INDEX "_testimonials_v_published_locale_idx" ON "_testimonials_v" USING btree ("published_locale");
  CREATE INDEX "_testimonials_v_latest_idx" ON "_testimonials_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_testimonials_v_locales_locale_parent_id_unique" ON "_testimonials_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_testimonials_v_locales_parent_id_idx" ON "_testimonials_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "partners_source_key_idx" ON "partners" USING btree ("source_key");
  CREATE INDEX "partners_image_idx" ON "partners" USING btree ("image_id");
  CREATE INDEX "partners_updated_at_idx" ON "partners" USING btree ("updated_at");
  CREATE INDEX "partners_created_at_idx" ON "partners" USING btree ("created_at");
  CREATE INDEX "partners__status_idx" ON "partners" USING btree ("_status");
  CREATE UNIQUE INDEX "partners_locales_locale_parent_id_unique" ON "partners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "partners_locales_parent_id_idx" ON "partners_locales" USING btree ("_parent_id");
  CREATE INDEX "_partners_v_parent_idx" ON "_partners_v" USING btree ("parent_id");
  CREATE INDEX "_partners_v_version_version_source_key_idx" ON "_partners_v" USING btree ("version_source_key");
  CREATE INDEX "_partners_v_version_version_image_idx" ON "_partners_v" USING btree ("version_image_id");
  CREATE INDEX "_partners_v_version_version_updated_at_idx" ON "_partners_v" USING btree ("version_updated_at");
  CREATE INDEX "_partners_v_version_version_created_at_idx" ON "_partners_v" USING btree ("version_created_at");
  CREATE INDEX "_partners_v_version_version__status_idx" ON "_partners_v" USING btree ("version__status");
  CREATE INDEX "_partners_v_created_at_idx" ON "_partners_v" USING btree ("created_at");
  CREATE INDEX "_partners_v_updated_at_idx" ON "_partners_v" USING btree ("updated_at");
  CREATE INDEX "_partners_v_snapshot_idx" ON "_partners_v" USING btree ("snapshot");
  CREATE INDEX "_partners_v_published_locale_idx" ON "_partners_v" USING btree ("published_locale");
  CREATE INDEX "_partners_v_latest_idx" ON "_partners_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_partners_v_locales_locale_parent_id_unique" ON "_partners_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_partners_v_locales_parent_id_idx" ON "_partners_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "media_bundled_name_idx" ON "media" USING btree ("bundled_name");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "contact_submissions_notification_idx" ON "contact_submissions" USING btree ("notification");
  CREATE INDEX "contact_submissions_updated_at_idx" ON "contact_submissions" USING btree ("updated_at");
  CREATE INDEX "contact_submissions_created_at_idx" ON "contact_submissions" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_hero_slides_id_idx" ON "payload_locked_documents_rels" USING btree ("hero_slides_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_advantages_id_idx" ON "payload_locked_documents_rels" USING btree ("advantages_id");
  CREATE INDEX "payload_locked_documents_rels_team_id_idx" ON "payload_locked_documents_rels" USING btree ("team_id");
  CREATE INDEX "payload_locked_documents_rels_fleet_id_idx" ON "payload_locked_documents_rels" USING btree ("fleet_id");
  CREATE INDEX "payload_locked_documents_rels_careers_id_idx" ON "payload_locked_documents_rels" USING btree ("careers_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_partners_id_idx" ON "payload_locked_documents_rels" USING btree ("partners_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_contact_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("contact_submissions_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "homepage_cta_cta_image_idx" ON "homepage" USING btree ("cta_image_id");
  CREATE INDEX "homepage__status_idx" ON "homepage" USING btree ("_status");
  CREATE UNIQUE INDEX "homepage_locales_locale_parent_id_unique" ON "homepage_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_locales_parent_id_idx" ON "homepage_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_cta_version_cta_image_idx" ON "_homepage_v" USING btree ("version_cta_image_id");
  CREATE INDEX "_homepage_v_version_version__status_idx" ON "_homepage_v" USING btree ("version__status");
  CREATE INDEX "_homepage_v_created_at_idx" ON "_homepage_v" USING btree ("created_at");
  CREATE INDEX "_homepage_v_updated_at_idx" ON "_homepage_v" USING btree ("updated_at");
  CREATE INDEX "_homepage_v_snapshot_idx" ON "_homepage_v" USING btree ("snapshot");
  CREATE INDEX "_homepage_v_published_locale_idx" ON "_homepage_v" USING btree ("published_locale");
  CREATE INDEX "_homepage_v_latest_idx" ON "_homepage_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_homepage_v_locales_locale_parent_id_unique" ON "_homepage_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_locales_parent_id_idx" ON "_homepage_v_locales" USING btree ("_parent_id");
  CREATE INDEX "header_menu_order_idx" ON "header_menu" USING btree ("_order");
  CREATE INDEX "header_menu_parent_id_idx" ON "header_menu" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "header_menu_locales_locale_parent_id_unique" ON "header_menu_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_menu_locales_parent_id_idx" ON "header_menu_locales" USING btree ("_parent_id");
  CREATE INDEX "header_logo_idx" ON "header" USING btree ("logo_id");
  CREATE INDEX "header__status_idx" ON "header" USING btree ("_status");
  CREATE UNIQUE INDEX "header_locales_locale_parent_id_unique" ON "header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_locales_parent_id_idx" ON "header_locales" USING btree ("_parent_id");
  CREATE INDEX "_header_v_version_menu_order_idx" ON "_header_v_version_menu" USING btree ("_order");
  CREATE INDEX "_header_v_version_menu_parent_id_idx" ON "_header_v_version_menu" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_header_v_version_menu_locales_locale_parent_id_unique" ON "_header_v_version_menu_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_header_v_version_menu_locales_parent_id_idx" ON "_header_v_version_menu_locales" USING btree ("_parent_id");
  CREATE INDEX "_header_v_version_version_logo_idx" ON "_header_v" USING btree ("version_logo_id");
  CREATE INDEX "_header_v_version_version__status_idx" ON "_header_v" USING btree ("version__status");
  CREATE INDEX "_header_v_created_at_idx" ON "_header_v" USING btree ("created_at");
  CREATE INDEX "_header_v_updated_at_idx" ON "_header_v" USING btree ("updated_at");
  CREATE INDEX "_header_v_snapshot_idx" ON "_header_v" USING btree ("snapshot");
  CREATE INDEX "_header_v_published_locale_idx" ON "_header_v" USING btree ("published_locale");
  CREATE INDEX "_header_v_latest_idx" ON "_header_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_header_v_locales_locale_parent_id_unique" ON "_header_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_header_v_locales_parent_id_idx" ON "_header_v_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_menu_order_idx" ON "footer_menu" USING btree ("_order");
  CREATE INDEX "footer_menu_parent_id_idx" ON "footer_menu" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_menu_locales_locale_parent_id_unique" ON "footer_menu_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_menu_locales_parent_id_idx" ON "footer_menu_locales" USING btree ("_parent_id");
  CREATE INDEX "footer__status_idx" ON "footer" USING btree ("_status");
  CREATE UNIQUE INDEX "footer_locales_locale_parent_id_unique" ON "footer_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_locales_parent_id_idx" ON "footer_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_menu_order_idx" ON "_footer_v_version_menu" USING btree ("_order");
  CREATE INDEX "_footer_v_version_menu_parent_id_idx" ON "_footer_v_version_menu" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_menu_locales_locale_parent_id_unique" ON "_footer_v_version_menu_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_menu_locales_parent_id_idx" ON "_footer_v_version_menu_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_version__status_idx" ON "_footer_v" USING btree ("version__status");
  CREATE INDEX "_footer_v_created_at_idx" ON "_footer_v" USING btree ("created_at");
  CREATE INDEX "_footer_v_updated_at_idx" ON "_footer_v" USING btree ("updated_at");
  CREATE INDEX "_footer_v_snapshot_idx" ON "_footer_v" USING btree ("snapshot");
  CREATE INDEX "_footer_v_published_locale_idx" ON "_footer_v" USING btree ("published_locale");
  CREATE INDEX "_footer_v_latest_idx" ON "_footer_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_footer_v_locales_locale_parent_id_unique" ON "_footer_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_locales_parent_id_idx" ON "_footer_v_locales" USING btree ("_parent_id");
  CREATE INDEX "company__status_idx" ON "company" USING btree ("_status");
  CREATE INDEX "_company_v_version_version__status_idx" ON "_company_v" USING btree ("version__status");
  CREATE INDEX "_company_v_created_at_idx" ON "_company_v" USING btree ("created_at");
  CREATE INDEX "_company_v_updated_at_idx" ON "_company_v" USING btree ("updated_at");
  CREATE INDEX "_company_v_snapshot_idx" ON "_company_v" USING btree ("snapshot");
  CREATE INDEX "_company_v_published_locale_idx" ON "_company_v" USING btree ("published_locale");
  CREATE INDEX "_company_v_latest_idx" ON "_company_v" USING btree ("latest");
  CREATE INDEX "contact_settings__status_idx" ON "contact_settings" USING btree ("_status");
  CREATE UNIQUE INDEX "contact_settings_locales_locale_parent_id_unique" ON "contact_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contact_settings_locales_parent_id_idx" ON "contact_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "_contact_settings_v_version_version__status_idx" ON "_contact_settings_v" USING btree ("version__status");
  CREATE INDEX "_contact_settings_v_created_at_idx" ON "_contact_settings_v" USING btree ("created_at");
  CREATE INDEX "_contact_settings_v_updated_at_idx" ON "_contact_settings_v" USING btree ("updated_at");
  CREATE INDEX "_contact_settings_v_snapshot_idx" ON "_contact_settings_v" USING btree ("snapshot");
  CREATE INDEX "_contact_settings_v_published_locale_idx" ON "_contact_settings_v" USING btree ("published_locale");
  CREATE INDEX "_contact_settings_v_latest_idx" ON "_contact_settings_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_contact_settings_v_locales_locale_parent_id_unique" ON "_contact_settings_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_contact_settings_v_locales_parent_id_idx" ON "_contact_settings_v_locales" USING btree ("_parent_id");
  CREATE INDEX "seo_settings_meta_meta_image_idx" ON "seo_settings" USING btree ("meta_image_id");
  CREATE INDEX "seo_settings__status_idx" ON "seo_settings" USING btree ("_status");
  CREATE UNIQUE INDEX "seo_settings_locales_locale_parent_id_unique" ON "seo_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "seo_settings_locales_parent_id_idx" ON "seo_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "_seo_settings_v_version_meta_version_meta_image_idx" ON "_seo_settings_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_seo_settings_v_version_version__status_idx" ON "_seo_settings_v" USING btree ("version__status");
  CREATE INDEX "_seo_settings_v_created_at_idx" ON "_seo_settings_v" USING btree ("created_at");
  CREATE INDEX "_seo_settings_v_updated_at_idx" ON "_seo_settings_v" USING btree ("updated_at");
  CREATE INDEX "_seo_settings_v_snapshot_idx" ON "_seo_settings_v" USING btree ("snapshot");
  CREATE INDEX "_seo_settings_v_published_locale_idx" ON "_seo_settings_v" USING btree ("published_locale");
  CREATE INDEX "_seo_settings_v_latest_idx" ON "_seo_settings_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_seo_settings_v_locales_locale_parent_id_unique" ON "_seo_settings_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_seo_settings_v_locales_parent_id_idx" ON "_seo_settings_v_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "hero_slides" CASCADE;
  DROP TABLE "hero_slides_locales" CASCADE;
  DROP TABLE "_hero_slides_v" CASCADE;
  DROP TABLE "_hero_slides_v_locales" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_locales" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_locales" CASCADE;
  DROP TABLE "advantages" CASCADE;
  DROP TABLE "advantages_locales" CASCADE;
  DROP TABLE "_advantages_v" CASCADE;
  DROP TABLE "_advantages_v_locales" CASCADE;
  DROP TABLE "team" CASCADE;
  DROP TABLE "team_locales" CASCADE;
  DROP TABLE "_team_v" CASCADE;
  DROP TABLE "_team_v_locales" CASCADE;
  DROP TABLE "fleet_specs" CASCADE;
  DROP TABLE "fleet_specs_locales" CASCADE;
  DROP TABLE "fleet" CASCADE;
  DROP TABLE "fleet_locales" CASCADE;
  DROP TABLE "_fleet_v_version_specs" CASCADE;
  DROP TABLE "_fleet_v_version_specs_locales" CASCADE;
  DROP TABLE "_fleet_v" CASCADE;
  DROP TABLE "_fleet_v_locales" CASCADE;
  DROP TABLE "careers" CASCADE;
  DROP TABLE "careers_locales" CASCADE;
  DROP TABLE "_careers_v" CASCADE;
  DROP TABLE "_careers_v_locales" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "testimonials_locales" CASCADE;
  DROP TABLE "_testimonials_v" CASCADE;
  DROP TABLE "_testimonials_v_locales" CASCADE;
  DROP TABLE "partners" CASCADE;
  DROP TABLE "partners_locales" CASCADE;
  DROP TABLE "_partners_v" CASCADE;
  DROP TABLE "_partners_v_locales" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "contact_submissions" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "homepage" CASCADE;
  DROP TABLE "homepage_locales" CASCADE;
  DROP TABLE "_homepage_v" CASCADE;
  DROP TABLE "_homepage_v_locales" CASCADE;
  DROP TABLE "header_menu" CASCADE;
  DROP TABLE "header_menu_locales" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_locales" CASCADE;
  DROP TABLE "_header_v_version_menu" CASCADE;
  DROP TABLE "_header_v_version_menu_locales" CASCADE;
  DROP TABLE "_header_v" CASCADE;
  DROP TABLE "_header_v_locales" CASCADE;
  DROP TABLE "footer_menu" CASCADE;
  DROP TABLE "footer_menu_locales" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_locales" CASCADE;
  DROP TABLE "_footer_v_version_menu" CASCADE;
  DROP TABLE "_footer_v_version_menu_locales" CASCADE;
  DROP TABLE "_footer_v" CASCADE;
  DROP TABLE "_footer_v_locales" CASCADE;
  DROP TABLE "company" CASCADE;
  DROP TABLE "_company_v" CASCADE;
  DROP TABLE "contact_settings" CASCADE;
  DROP TABLE "contact_settings_locales" CASCADE;
  DROP TABLE "_contact_settings_v" CASCADE;
  DROP TABLE "_contact_settings_v_locales" CASCADE;
  DROP TABLE "seo_settings" CASCADE;
  DROP TABLE "seo_settings_locales" CASCADE;
  DROP TABLE "_seo_settings_v" CASCADE;
  DROP TABLE "_seo_settings_v_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_hero_slides_primary_mode";
  DROP TYPE "public"."enum_hero_slides_primary_topic";
  DROP TYPE "public"."enum_hero_slides_secondary_mode";
  DROP TYPE "public"."enum_hero_slides_secondary_topic";
  DROP TYPE "public"."enum_hero_slides_status";
  DROP TYPE "public"."enum__hero_slides_v_version_primary_mode";
  DROP TYPE "public"."enum__hero_slides_v_version_primary_topic";
  DROP TYPE "public"."enum__hero_slides_v_version_secondary_mode";
  DROP TYPE "public"."enum__hero_slides_v_version_secondary_topic";
  DROP TYPE "public"."enum__hero_slides_v_version_status";
  DROP TYPE "public"."enum__hero_slides_v_published_locale";
  DROP TYPE "public"."enum_services_status";
  DROP TYPE "public"."enum__services_v_version_status";
  DROP TYPE "public"."enum__services_v_published_locale";
  DROP TYPE "public"."enum_advantages_status";
  DROP TYPE "public"."enum__advantages_v_version_status";
  DROP TYPE "public"."enum__advantages_v_published_locale";
  DROP TYPE "public"."enum_team_status";
  DROP TYPE "public"."enum__team_v_version_status";
  DROP TYPE "public"."enum__team_v_published_locale";
  DROP TYPE "public"."enum_fleet_action_mode";
  DROP TYPE "public"."enum_fleet_action_topic";
  DROP TYPE "public"."enum_fleet_status";
  DROP TYPE "public"."enum__fleet_v_version_action_mode";
  DROP TYPE "public"."enum__fleet_v_version_action_topic";
  DROP TYPE "public"."enum__fleet_v_version_status";
  DROP TYPE "public"."enum__fleet_v_published_locale";
  DROP TYPE "public"."enum_careers_status";
  DROP TYPE "public"."enum__careers_v_version_status";
  DROP TYPE "public"."enum__careers_v_published_locale";
  DROP TYPE "public"."enum_testimonials_status";
  DROP TYPE "public"."enum__testimonials_v_version_status";
  DROP TYPE "public"."enum__testimonials_v_published_locale";
  DROP TYPE "public"."enum_partners_status";
  DROP TYPE "public"."enum__partners_v_version_status";
  DROP TYPE "public"."enum__partners_v_published_locale";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_contact_submissions_source";
  DROP TYPE "public"."enum_contact_submissions_topic";
  DROP TYPE "public"."enum_contact_submissions_locale";
  DROP TYPE "public"."enum_contact_submissions_notification";
  DROP TYPE "public"."enum_homepage_cta_action_mode";
  DROP TYPE "public"."enum_homepage_cta_action_topic";
  DROP TYPE "public"."enum_homepage_careers_action_mode";
  DROP TYPE "public"."enum_homepage_careers_action_topic";
  DROP TYPE "public"."enum_homepage_status";
  DROP TYPE "public"."enum__homepage_v_version_cta_action_mode";
  DROP TYPE "public"."enum__homepage_v_version_cta_action_topic";
  DROP TYPE "public"."enum__homepage_v_version_careers_action_mode";
  DROP TYPE "public"."enum__homepage_v_version_careers_action_topic";
  DROP TYPE "public"."enum__homepage_v_version_status";
  DROP TYPE "public"."enum__homepage_v_published_locale";
  DROP TYPE "public"."enum_header_menu_section";
  DROP TYPE "public"."enum_header_action_mode";
  DROP TYPE "public"."enum_header_action_topic";
  DROP TYPE "public"."enum_header_status";
  DROP TYPE "public"."enum__header_v_version_menu_section";
  DROP TYPE "public"."enum__header_v_version_action_mode";
  DROP TYPE "public"."enum__header_v_version_action_topic";
  DROP TYPE "public"."enum__header_v_version_status";
  DROP TYPE "public"."enum__header_v_published_locale";
  DROP TYPE "public"."enum_footer_menu_section";
  DROP TYPE "public"."enum_footer_action_mode";
  DROP TYPE "public"."enum_footer_action_topic";
  DROP TYPE "public"."enum_footer_credit_mode";
  DROP TYPE "public"."enum_footer_credit_topic";
  DROP TYPE "public"."enum_footer_status";
  DROP TYPE "public"."enum__footer_v_version_menu_section";
  DROP TYPE "public"."enum__footer_v_version_action_mode";
  DROP TYPE "public"."enum__footer_v_version_action_topic";
  DROP TYPE "public"."enum__footer_v_version_credit_mode";
  DROP TYPE "public"."enum__footer_v_version_credit_topic";
  DROP TYPE "public"."enum__footer_v_version_status";
  DROP TYPE "public"."enum__footer_v_published_locale";
  DROP TYPE "public"."enum_company_status";
  DROP TYPE "public"."enum__company_v_version_status";
  DROP TYPE "public"."enum__company_v_published_locale";
  DROP TYPE "public"."enum_contact_settings_status";
  DROP TYPE "public"."enum__contact_settings_v_version_status";
  DROP TYPE "public"."enum__contact_settings_v_published_locale";
  DROP TYPE "public"."enum_seo_settings_status";
  DROP TYPE "public"."enum__seo_settings_v_version_status";
  DROP TYPE "public"."enum__seo_settings_v_published_locale";`)
}

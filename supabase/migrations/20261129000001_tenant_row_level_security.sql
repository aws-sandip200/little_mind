-- API transactions must set app.current_school_id from the verified JWT school claim.
-- Use a non-owner application DB role; table owners and service-role credentials bypass RLS.
do $$
declare t text;
begin
 foreach t in array array['classrooms','app_users','children','child_guardians','child_consents','domain_observations','catching_power_trials','child_food_preferences','meal_logs','profile_snapshots'] loop
  execute format('alter table %I enable row level security',t);
  execute format('create policy tenant_isolation on %I using (school_id = nullif(current_setting(''app.current_school_id'',true),'''')::uuid) with check (school_id = nullif(current_setting(''app.current_school_id'',true),'''')::uuid)',t);
 end loop;
end $$;
alter table food_items enable row level security;
alter table food_nutrient_map enable row level security;
create policy food_catalogue_read on food_items for select using(active=true);
create policy food_nutrient_read on food_nutrient_map for select using(exists(select 1 from food_items f where f.id=food_id and f.active=true));
alter table schools enable row level security;
create policy school_member_read on schools for select using(id=nullif(current_setting('app.current_school_id',true),'')::uuid);
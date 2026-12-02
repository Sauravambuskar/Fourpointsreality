begin;
select plan(8);

select has_table('public', 'leads', 'leads exists');
select row_security_active('public.leads'::regclass, 'RLS is active');
select has_index('public', 'leads', 'leads_created_at_idx', 'lead timeline is indexed');
select col_not_null('public', 'leads', 'name', 'name is required');
select col_not_null('public', 'leads', 'email', 'email is required');
select col_not_null('public', 'leads', 'phone', 'phone is required');
select col_not_null('public', 'leads', 'consent_contact', 'contact consent is required');
select col_not_null('public', 'leads', 'consent_privacy', 'privacy consent is required');

select * from finish();
rollback;

begin;
select plan(6);

select has_table('public', 'cms_entries', 'cms_entries exists');
select row_security_active('public.cms_entries'::regclass, 'RLS is active');
select has_index('public', 'cms_entries', 'cms_entries_kind_slug_key', 'kind and slug are unique');
select has_index('public', 'cms_entries', 'cms_entries_published_lookup_idx', 'published lookup is indexed');
select col_not_null('public', 'cms_entries', 'content', 'content is required');
select col_not_null('public', 'cms_entries', 'status', 'status is required');

select * from finish();
rollback;

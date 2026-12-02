create table public.cms_entries (
  id bigint generated always as identity primary key,
  kind text not null,
  slug text not null,
  title text not null,
  status text not null default 'draft',
  sort_order integer not null default 0,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  constraint cms_entries_kind_check check (kind in ('project', 'post', 'page')),
  constraint cms_entries_status_check check (status in ('draft', 'published')),
  constraint cms_entries_slug_check check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint cms_entries_kind_slug_key unique (kind, slug),
  constraint cms_entries_content_object_check check (jsonb_typeof(content) = 'object')
);

create index cms_entries_published_lookup_idx
  on public.cms_entries (kind, sort_order, updated_at desc)
  where status = 'published';

alter table public.cms_entries enable row level security;

revoke all on table public.cms_entries from anon, authenticated;
grant select on table public.cms_entries to anon;
grant select, insert, update, delete on table public.cms_entries to authenticated;
grant usage, select on sequence public.cms_entries_id_seq to authenticated;

create policy "Published CMS content is public"
  on public.cms_entries for select
  to anon, authenticated
  using (status = 'published');

create policy "Admins can view all CMS content"
  on public.cms_entries for select
  to authenticated
  using ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));

create policy "Admins can create CMS content"
  on public.cms_entries for insert
  to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));

create policy "Admins can update CMS content"
  on public.cms_entries for update
  to authenticated
  using ((select public.has_role((select auth.uid()), 'admin'::public.app_role)))
  with check ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));

create policy "Admins can delete CMS content"
  on public.cms_entries for delete
  to authenticated
  using ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));

create trigger update_cms_entries_updated_at
  before update on public.cms_entries
  for each row execute function public.update_updated_at_column();

insert into public.cms_entries (kind, slug, title, status, sort_order, published_at, content) values
('project', 'orvessa-residences', 'Orvessa Residences', 'published', 10, now(), $json${
  "area":"Al Furjan, Dubai","kind":"Branded residences","price":"From AED 1.27M","completion":"Q3 2028","residences":"92 apartments","partner":"BNW Developments","image":"/media/projects/orvessa-v3.png","imageFit":"contain","heroImage":"/media/projects/orvessa-v3.png","heroPosition":"center 42%","brochure":"/media/brochures/orvessa-brochure.pdf","description":"A Michel Adam branded address in Al Furjan, with one, two and three-bedroom residences shaped around rooftop wellness, work and family life.","overview":"Orvessa brings urban convenience together with a sculptural facade inspired by the fluid motion of ocean waves. Two basement levels, a ground floor, two podium levels, fourteen residential floors and a rooftop create a composed vertical community in one of Dubai's most connected neighbourhoods.","amenities":["Rooftop swimming pool","Gym and wellness spaces","Co-working lounge","Steam room and sauna","Outdoor family seating","Barbecue area","Children's play area","Landscaped rooftop lounge"],"residenceTypes":["1 bedroom","2 bedrooms","3 bedrooms","Retail"],"locationHighlights":["7 minutes to Al Furjan Metro","9 minutes to Expo City Dubai","16 minutes to Palm Jumeirah"],"gallery":[{"src":"/media/projects/orvessa-residences/01-overview.webp","alt":"Orvessa Residences architecture and interior overview"},{"src":"/media/projects/orvessa-residences/02-residences.webp","alt":"Orvessa Residences rooftop pool and project details"}]
}$json$::jsonb),
('project', 'taj-wellington-mews', 'Taj Wellington Mews', 'published', 20, now(), $json${
  "area":"Al Marjan Island, Ras Al Khaimah","kind":"Hotel apartments","price":"From AED 1.5M","completion":"Q1 2028","residences":"336 units","partner":"BNW Developments","brand":"Taj","tagline":"Heritage and wellness","image":"/media/projects/taj.png","heroImage":"/media/projects/taj.png","heroPosition":"center 48%","brochure":"/media/brochures/taj-brochure.pdf","description":"Taj-branded twin-tower hotel apartments shaped around ocean views, refined hospitality, wellness and a premium island lifestyle.","overview":"Taj Wellington Mews brings heritage and contemporary island living together through two interconnected towers curving above a circular podium. Ocean views, generous natural light, fully furnished apartments and private balconies establish a serene residential experience close to Ras Al Khaimah's emerging leisure destinations.","amenities":["Open-air cinema","Gym and fitness studio","Swimming pool","Signature dining restaurant","Wellness spa","Meditation pavilion","Poolside lounge","Private meeting lounge"],"residenceTypes":["Studio","1 bedroom","2 bedrooms","3 bedrooms","Retail"],"locationHighlights":["Waterfront setting on Al Marjan Island","Close to the Wynn growth corridor","Direct access to Ras Al Khaimah's resort district"],"gallery":[{"src":"/media/projects/taj-wellington-mews/01-amenities.webp","alt":"Taj Wellington Mews architecture, apartments and amenities"},{"src":"/media/projects/taj-wellington-mews/02-facts.webp","alt":"Taj Wellington Mews pool and project information"}]
}$json$::jsonb),
('project', 'radisson-blu-dubai-central', 'Radisson Blu Dubai Central', 'published', 30, now(), $json${
  "area":"RAK Central, Ras Al Khaimah","kind":"Hospitality-led residences","price":"From AED 1.12M","completion":"Q4 2029","residences":"222 apartments","partner":"BNW Developments","brand":"Radisson Blu","tagline":"Urban resort living","image":"/media/projects/radisson.png","heroImage":"/media/projects/radisson-blu-dubai-central/02-sunset-view.webp","heroPosition":"center 42%","brochure":"/media/brochures/radisson-brochure.pdf","description":"Hospitality-led residences in RAK Central, positioned for the emirate's growing business, leisure and live-work-play demand.","overview":"Radisson Blu Residences is conceived as an elevated address guided by comfort, composure and intelligent urban planning. Architecture, spatial openness and considered communal areas come together within RAK Central's evolving business and lifestyle district.","amenities":["Spa and sauna","Rooftop pool bar","Children's club and play areas","Gymnasium","Swimming pool","Outdoor cinema","Outdoor bar","Barbecue areas"],"residenceTypes":["Studio","Executive suite","Presidential suite","Retail"],"locationHighlights":["8 minutes to Al Marjan Island","10 minutes to Wynn Resort","15 minutes to RAK International Airport","45 minutes to Dubai International Airport"],"gallery":[{"src":"/media/projects/radisson-blu-dubai-central/01-facade.webp","alt":"Radisson Blu development facade"},{"src":"/media/projects/radisson-blu-dubai-central/02-sunset-view.webp","alt":"Radisson Blu development at sunset"},{"src":"/media/projects/radisson-blu-dubai-central/03-aerial-view.webp","alt":"Aerial view of Radisson Blu Residences"},{"src":"/media/projects/radisson-blu-dubai-central/04-landmark.webp","alt":"Radisson Blu landmark architecture"},{"src":"/media/projects/radisson-blu-dubai-central/05-amenities.webp","alt":"Radisson Blu pool deck and amenities"},{"src":"/media/projects/radisson-blu-dubai-central/06-residence.webp","alt":"Radisson Blu residence interior"}]
}$json$::jsonb),
('project', 'tonino-lamborghini-residences', 'Tonino Lamborghini Residences', 'published', 40, now(), $json${
  "area":"Al Marjan Island, Ras Al Khaimah","kind":"Waterfront residences","price":"From AED 1.69M","completion":"Q4 2028","residences":"378 units","partner":"BNW Developments","brand":"Tonino Lamborghini","tagline":"Italian craftsmanship","image":"/media/projects/tonino.png","heroImage":"/media/projects/tonino-lamborghini-residences/01-facade.webp","heroPosition":"center 48%","brochure":"/media/brochures/lamborghini-brochure.pdf","description":"Italian-inspired waterfront residences, penthouses, villas and mansions with an expressive design language and resort-style wellness.","overview":"Guided by the Tonino Lamborghini ethos of elegance, uncompromising style and innovation, the residences pair Italian sophistication with the sea and sand of Al Marjan Island. Cascading terraces and sky gardens give the development its distinctive coastal profile.","amenities":["Swimming pool and children's pool","Children's play area","Parents' lounge","Gymnasium and sauna","Yoga area","Outdoor cinema","Barbecue area","Zen garden and pool bar"],"residenceTypes":["Studio","1 bedroom","2 bedrooms","3 bedrooms","Penthouses","Villas","Mansions"],"locationHighlights":["5 minutes to Al Marjan Island Boulevard","8 minutes to Wynn Resort","10 minutes to RAK Central","34 minutes to RAK International Airport"],"gallery":[{"src":"/media/projects/tonino-lamborghini-residences/01-facade.webp","alt":"Tonino Lamborghini Residences facade"},{"src":"/media/projects/tonino-lamborghini-residences/02-pool.webp","alt":"Tonino Lamborghini Residences pool"},{"src":"/media/projects/tonino-lamborghini-residences/03-lobby.webp","alt":"Tonino Lamborghini Residences lobby"},{"src":"/media/projects/tonino-lamborghini-residences/04-gym.webp","alt":"Tonino Lamborghini Residences gym"},{"src":"/media/projects/tonino-lamborghini-residences/05-living-room.webp","alt":"Tonino Lamborghini Residences living room"},{"src":"/media/projects/tonino-lamborghini-residences/06-bedroom.webp","alt":"Tonino Lamborghini Residences bedroom"}]
}$json$::jsonb),
('post', 'off-plan-investment-checklist', 'What to compare before investing off-plan', 'published', 10, now(), $json${"excerpt":"The practical questions to ask about delivery, demand, ownership costs and long-term value.","image":"/images/hero-residence.png","tag":"Investment","read":"6 min read","body":"Before investing off-plan, compare developer credibility, construction milestones, payment plans, service charges, rental demand and the complete cost of ownership."}$json$::jsonb),
('post', 'architecture-and-property-value', 'How architecture influences property value', 'published', 20, now(), $json${"excerpt":"Why proportion, light, material choices and planning influence both everyday experience and long-term property value.","image":"/images/material-detail.png","tag":"Perspective","read":"8 min read","body":"Good architecture improves more than appearance. Planning efficiency, natural light, ventilation and durable materials shape both daily life and long-term demand."}$json$::jsonb),
('post', 'evaluating-branded-residences', 'How to evaluate a branded residence', 'published', 30, now(), $json${"excerpt":"A clear framework for evaluating a branded residence beyond the brochure.","image":"/images/story-interior.png","tag":"Buyer guide","read":"7 min read","body":"A branded residence should be evaluated through the quality of its location, operator, design, service model and long-term ownership costs—not the name alone."}$json$::jsonb),
('page', 'home', 'Home Page', 'published', 10, now(), $json${"heroTitle":"Spaces that shape the way you live.","heroIntro":"Curated residences, thoughtful spaces and exceptional real estate opportunities.","approachTitle":"The FourPoints approach to real estate.","approachCopy":"We bring architecture, light, location and long-term value together to offer property guidance with a clear point of view.","contactTitle":"A private introduction to your next address.","contactCopy":"Tell us what you are looking for and we will help you discover the right property."}$json$::jsonb),
('page', 'about', 'About Us', 'published', 20, now(), $json${"label":"About FourPoints","title":"A clear point of view on property.","introduction":"FourPoints Realty brings market understanding, architectural knowledge and thoughtful advice to every property decision.","storyHeading":"Real estate guidance should feel considered, not complicated.","storyParagraphOne":"We work with homebuyers, investors, landowners and businesses who want more than a list of available properties.","storyParagraphTwo":"We listen closely, research deeply and recommend only what we would stand behind ourselves."}$json$::jsonb),
('page', 'contact', 'Contact Us', 'published', 30, now(), $json${"label":"Contact FourPoints","title":"A private introduction to your next address.","introduction":"Tell us what you are considering. We will listen, ask the right questions and help you see the next step clearly.","address":"By appointment","email":"hello@fourpointsrealty.example","phone":"+91 90000 00000","formTitle":"Start a conversation."}$json$::jsonb)
on conflict (kind, slug) do nothing;

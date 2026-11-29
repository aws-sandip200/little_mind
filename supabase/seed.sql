insert into food_items(name,region,allergens,diet_tags) values
('Rice','India','{}',array['VEGETARIAN','VEGAN']),
('Moong dal','India','{}',array['VEGETARIAN','VEGAN']),
('Ragi porridge','India','{}',array['VEGETARIAN','VEGAN']),
('Banana','Global','{}',array['VEGETARIAN','VEGAN']),
('Curd','India',array['MILK'],array['VEGETARIAN']),
('Peanut chikki','India',array['PEANUT'],array['VEGETARIAN','VEGAN'])
on conflict do nothing;
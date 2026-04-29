insert into public.evacuation_centers (name, barangay, address, capacity, contact, status)
values
  ('Butuan City School Gym', 'Libertad', 'Main campus gymnasium', 420, 'City DRRMO Desk', 'open'),
  ('Barangay Ampayon Covered Court', 'Ampayon', 'Covered court near barangay hall', 260, 'Barangay Response Team', 'near_capacity'),
  ('Baan Riverside Multi-Purpose Hall', 'Baan Riverside', 'Multi-purpose hall', 180, 'Barangay Hotline', 'open')
on conflict do nothing;

insert into public.alerts (title, message, barangay, severity)
values
  ('Moderate flood watch', 'Avoid low-lying roads near the river. Prepare go bags and monitor community updates.', 'Baan Riverside', 'medium'),
  ('Evacuation center ready', 'Butuan City School Gym is open for temporary shelter and relief coordination.', 'Libertad', 'low')
on conflict do nothing;

insert into public.flood_reports (reporter_name, barangay, street, water_level, urgency, notes, status)
values
  ('Community volunteer', 'Baan Riverside', 'Riverbank Road', 'ankle_deep', 'medium', 'Water is rising slowly; tricycles still passing but pedestrians are avoiding the area.', 'verified'),
  ('Resident', 'Libertad', 'Market access road', 'knee_deep', 'high', 'Students and vendors need a safer route; vehicles are turning back.', 'new'),
  ('Barangay watcher', 'Ampayon', 'National highway shoulder', 'ankle_deep', 'low', 'Drainage is slow; passable for now.', 'resolved')
on conflict do nothing;

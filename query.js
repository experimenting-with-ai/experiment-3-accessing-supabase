import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  '<project-url>',
  '<anon-key>'
)

const { data, error } = await supabase
  .from('Programs')
  .select('*')
  .ilike('course_name', '%AI%')

if (error) {
  console.error('Error:', error.message)
} else {
  console.log(`Found ${data.length} program(s) with "AI" in course_name:\n`)
  console.log(JSON.stringify(data, null, 2))
}

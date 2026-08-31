import { supabase } from './supabaseClient'

export async function fetchCustomers() {
  const { data, error } = await supabase
    .from('customers')
    .select('*, vehicles(*)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function addCustomer(input) {
  const { name, contact, status, vehicle } = input

  const { data: customer, error } = await supabase
    .from('customers')
    .insert({ name, contact, status })
    .select()
    .single()
  if (error) throw error

  if (vehicle && vehicle.plate && vehicle.model) {
    const { error: vError } = await supabase.from('vehicles').insert({
      customer_id: customer.id,
      plate: vehicle.plate,
      model: vehicle.model,
      vin: vehicle.vin || null,
      last_visit: vehicle.last_visit || null,
    })
    if (vError) throw vError
  }

  return customer
}

export async function addVehicle(customerId, vehicle) {
  const { error } = await supabase.from('vehicles').insert({
    customer_id: customerId,
    plate: vehicle.plate,
    model: vehicle.model,
    vin: vehicle.vin || null,
    last_visit: vehicle.last_visit || null,
  })
  if (error) throw error
}

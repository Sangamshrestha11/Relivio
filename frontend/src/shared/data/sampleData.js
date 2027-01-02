import { dateFromToday as date } from '../utils/format'

// SAMPLE DATA for the frontend demo. None of these records are real.
// Later, each list will come from a FastAPI endpoint instead.
export const sampleData = {
  disasters: [
    { id: 'DS-101', title: 'Koshi River Flooding', category: 'Flood', district: 'Sunsari', location: 'Barahakshetra', severity: 'Critical', status: 'Active', date: date(-1), description: 'Floodwater has cut access to several riverbank settlements.' },
    { id: 'DS-102', title: 'Melamchi Slope Failure', category: 'Landslide', district: 'Sindhupalchok', location: 'Melamchi', severity: 'High', status: 'Active', date: date(-3), description: 'Slope failure has displaced households in wards 6 and 7.' },
    { id: 'DS-103', title: 'Biratnagar Urban Flooding', category: 'Flood', district: 'Morang', location: 'Biratnagar', severity: 'High', status: 'Active', date: date(-5), description: 'Low-lying neighbourhoods require temporary shelter and drinking water.' },
    { id: 'DS-104', title: 'Mechi River Overflow', category: 'Flood', district: 'Jhapa', location: 'Bhadrapur', severity: 'Moderate', status: 'Monitoring', date: date(-9), description: 'Local teams are monitoring river levels and road access.' },
    { id: 'DS-105', title: 'Balaju Industrial Fire', category: 'Fire', district: 'Kathmandu', location: 'Kathmandu', severity: 'Moderate', status: 'Resolved', date: date(-13), description: 'Local responders have contained the fire.' },
  ],

  areas: [
    { id: 'AR-101', district: 'Sunsari', location: 'Barahakshetra', category: 'Flood', population: 12480, severity: 'Critical', needs: 'Water and emergency food', assignee: 'U-4', date: date(-1) },
    { id: 'AR-102', district: 'Sindhupalchok', location: 'Melamchi', category: 'Landslide', population: 4280, severity: 'High', needs: 'Blankets and medical supplies', assignee: 'U-4', date: date(-2) },
    { id: 'AR-103', district: 'Morang', location: 'Biratnagar', category: 'Flood', population: 6280, severity: 'High', needs: 'Drinking water and food', assignee: '', date: date(-3) },
    { id: 'AR-104', district: 'Jhapa', location: 'Bhadrapur', category: 'Flood', population: 1810, severity: 'Moderate', needs: 'Food and blankets', assignee: '', date: date(-4) },
    { id: 'AR-105', district: 'Kathmandu', location: 'Kathmandu', category: 'Fire', population: 420, severity: 'Moderate', needs: 'Basic medical supplies', assignee: '', date: date(-5) },
  ],

  requests: [
    { id: 'RQ-101', title: 'Safe drinking water', owner: 'U-5', district: 'Sunsari', resource: 'Water', quantity: 2400, urgency: 'Critical', status: 'Submitted', date: date(0) },
    { id: 'RQ-102', title: 'Warm blankets for temporary shelters', owner: 'U-4', district: 'Sindhupalchok', resource: 'Blankets', quantity: 700, urgency: 'High', status: 'Approved', date: date(-1) },
    { id: 'RQ-103', title: 'Emergency food rations', owner: 'U-4', district: 'Sunsari', resource: 'Food', quantity: 1800, urgency: 'High', status: 'Under Review', date: date(-2) },
    { id: 'RQ-104', title: 'Essential first aid kits', owner: 'U-5', district: 'Morang', resource: 'Medicine', quantity: 80, urgency: 'Moderate', status: 'Delivered', date: date(-3) },
    { id: 'RQ-105', title: 'Food for community shelters', owner: 'U-5', district: 'Jhapa', resource: 'Food', quantity: 320, urgency: 'Moderate', status: 'In Progress', date: date(-4) },
    { id: 'RQ-106', title: 'Basic medical kits', owner: 'U-4', district: 'Sindhupalchok', resource: 'Medicine', quantity: 150, urgency: 'High', status: 'Rejected', date: date(-5) },
  ],

  warehouses: [
    { id: 'WH-01', name: 'Koshi Relief Hub', location: 'Itahari', district: 'Sunsari' },
    { id: 'WH-02', name: 'Bagmati Central Depot', location: 'Bhaktapur', district: 'Bhaktapur' },
    { id: 'WH-03', name: 'Gandaki Emergency Store', location: 'Pokhara', district: 'Kaski' },
  ],

  inventory: [
    { id: 'ST-11', warehouse: 'WH-01', resource: 'Water', quantity: 8400, minimum: 1500 },
    { id: 'ST-12', warehouse: 'WH-01', resource: 'Food', quantity: 5200, minimum: 1000 },
    { id: 'ST-13', warehouse: 'WH-01', resource: 'Medicine', quantity: 180, minimum: 200 },
    { id: 'ST-14', warehouse: 'WH-01', resource: 'Blankets', quantity: 920, minimum: 400 },
    { id: 'ST-21', warehouse: 'WH-02', resource: 'Water', quantity: 11000, minimum: 1500 },
    { id: 'ST-22', warehouse: 'WH-02', resource: 'Food', quantity: 8100, minimum: 1000 },
    { id: 'ST-23', warehouse: 'WH-02', resource: 'Medicine', quantity: 720, minimum: 200 },
    { id: 'ST-24', warehouse: 'WH-02', resource: 'Blankets', quantity: 2200, minimum: 400 },
    { id: 'ST-31', warehouse: 'WH-03', resource: 'Water', quantity: 2800, minimum: 1500 },
    { id: 'ST-32', warehouse: 'WH-03', resource: 'Food', quantity: 1900, minimum: 1000 },
    { id: 'ST-33', warehouse: 'WH-03', resource: 'Medicine', quantity: 130, minimum: 200 },
    { id: 'ST-34', warehouse: 'WH-03', resource: 'Blankets', quantity: 460, minimum: 400 },
  ],

  movements: [
    { id: 'MV-101', resource: 'Water', warehouse: 'WH-01', type: 'Stock-In', quantity: 1200, date: date(-1) },
    { id: 'MV-102', resource: 'Food', warehouse: 'WH-01', type: 'Stock-Out', quantity: 450, date: date(-2) },
    { id: 'MV-103', resource: 'Blankets', warehouse: 'WH-02', type: 'Stock-In', quantity: 500, date: date(-3) },
  ],

  vehicles: [
    { id: 'VH-01', status: 'Assigned' },
    { id: 'VH-02', status: 'Available' },
    { id: 'VH-03', status: 'Available' },
    { id: 'VH-04', status: 'Maintenance' },
  ],

  deliveries: [
    { id: 'DL-101', warehouse: 'WH-01', district: 'Sunsari', resource: 'Water', quantity: 700, expected: date(1), status: 'In Transit', assignee: 'U-4' },
    { id: 'DL-102', warehouse: 'WH-02', district: 'Sindhupalchok', resource: 'Blankets', quantity: 700, expected: date(2), status: 'Approved', assignee: 'U-4' },
    { id: 'DL-103', warehouse: 'WH-01', district: 'Morang', resource: 'Medicine', quantity: 80, expected: date(-2), status: 'Delivered', assignee: '' },
  ],

  allocations: [
    { id: 'AL-101', warehouse: 'WH-02', district: 'Sindhupalchok', resource: 'Blankets', quantity: 700, unmet: 0, priority: 'High', status: 'Approved' },
  ],
}
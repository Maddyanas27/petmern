// Using placeholder images for missing assets
const placeholderImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f0f0f0'/%3E%3Ctext x='100' y='100' text-anchor='middle' dy='.3em' fill='%23999' font-family='Arial' font-size='16'%3EImage%3C/text%3E%3C/svg%3E"

// Custom AnasDel Logo - Improved Design
const anasdelLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60' viewBox='0 0 200 60'%3E%3Cdefs%3E%3ClinearGradient id='logoGradient' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23ff6b35;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23ff8a65;stop-opacity:1' /%3E%3C/linearGradient%3E%3Cfilter id='shadow' x='-20%25' y='-20%25' width='140%25' height='140%25'%3E%3CfeDropShadow dx='2' dy='2' stdDeviation='2' flood-color='%23000' flood-opacity='0.1'/%3E%3C/filter%3E%3C/defs%3E%3Crect width='200' height='60' fill='none'/%3E%3C!-- Logo Icon --%3E%3Ccircle cx='25' cy='30' r='12' fill='url(%23logoGradient)' filter='url(%23shadow)'/%3E%3Ctext x='25' y='35' text-anchor='middle' font-family='Inter, Arial, sans-serif' font-size='12' font-weight='800' fill='white'%3EAD%3C/text%3E%3C!-- Anas Text --%3E%3Ctext x='50' y='32' text-anchor='middle' font-family='Inter, Arial, sans-serif' font-size='20' font-weight='800' fill='url(%23logoGradient)'%3EAnas%3C/text%3E%3C!-- DEL Text --%3E%3Ctext x='50' y='48' text-anchor='middle' font-family='Inter, Arial, sans-serif' font-size='12' font-weight='700' fill='%232c3e50'%3EDEL%3C/text%3E%3C!-- Delivery Icon --%3E%3Cpath d='M 160 25 L 170 30 L 160 35 M 170 30 L 175 30' stroke='%23ff6b35' stroke-width='2' fill='none'/%3E%3Ccircle cx='175' cy='30' r='3' fill='%23ff6b35'/%3E%3C/svg%3E"

// Create specific icons for admin functionality
const addIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%234CAF50'/%3E%3Cpath d='M12 6v12M6 12h12' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"

const orderIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M9 12l2 2 4-4' stroke='%232196F3' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3Cpath d='M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z' stroke='%232196F3' stroke-width='2' fill='none'/%3E%3C/svg%3E"

const profileImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23E0E0E0'/%3E%3Ccircle cx='20' cy='15' r='6' fill='%23999'/%3E%3Cpath d='M8 32c0-6.627 5.373-12 12-12s12 5.373 12 12' fill='%23999'/%3E%3C/svg%3E"

const uploadArea = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f8f9fa' stroke='%23dee2e6' stroke-width='2' stroke-dasharray='10,5'/%3E%3Cpath d='M100 60v40M80 100h40' stroke='%236c757d' stroke-width='3' stroke-linecap='round'/%3E%3Ctext x='100' y='140' text-anchor='middle' fill='%236c757d' font-family='Arial' font-size='14'%3EUpload Area%3C/text%3E%3C/svg%3E"

const parcelIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M3 7h18v10H3z' fill='%23FF9800'/%3E%3Cpath d='M3 7l9-4 9 4' stroke='%23E65100' stroke-width='2' fill='none'/%3E%3Cpath d='M7 7v10M17 7v10' stroke='%23E65100' stroke-width='2'/%3E%3C/svg%3E"

const dashboardIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Crect x='3' y='3' width='7' height='7' fill='%23673AB7'/%3E%3Crect x='14' y='3' width='7' height='7' fill='%23673AB7'/%3E%3Crect x='3' y='14' width='7' height='7' fill='%23673AB7'/%3E%3Crect x='14' y='14' width='7' height='7' fill='%23673AB7'/%3E%3C/svg%3E"

export const assets = {
  logo: anasdelLogo,
  add_icon: addIcon,
  order_icon: orderIcon,
  profile_image: profileImage,
  upload_area: uploadArea,
  parcel_icon: parcelIcon,
  dashboard_icon: dashboardIcon,
}

import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import EventIcon from '@mui/icons-material/Event'
import FolderIcon from '@mui/icons-material/Folder'
import SettingsIcon from '@mui/icons-material/Settings'
import { NavLink } from 'react-router-dom'

const width = 240

export default function SideNav({ mobileOpen, onClose }) {
  const content = (
    <div>
      <Toolbar />
      <List>
        {[
          { label: 'Overview', icon: <DashboardIcon />, to: '/app' },
          { label: 'Bookings', icon: <EventIcon />, to: '/app/bookings' },
          { label: 'Documents', icon: <FolderIcon />, to: '/app/docs' },
          { label: 'Settings', icon: <SettingsIcon />, to: '/app/settings' },
        ].map(item => (
          <ListItemButton key={item.to} component={NavLink} to={item.to} onClick={onClose}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </div>
  )
  return (
    <>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { width } }}
      >
        {content}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{ display: { xs: 'none', md: 'block' }, '& .MuiDrawer-paper': { width, boxSizing: 'border-box' } }}
        open
      >
        {content}
      </Drawer>
    </>
  )
}

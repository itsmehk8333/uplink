import { Button, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import React, { useEffect, useState } from 'react';
import AddMonitorModel from '../Components/AddMonitorModel';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
function Dashboard() {
    const [addMonitor, setAddMonitor] = useState(false);
    const [websites, setWebsites] = useState([]);

    useEffect(() => {
        console.log(websites, "websites")
    }, [websites]);

    function openMonitor() {
        setAddMonitor((prev) => !prev);
    }

    return (
        <>
            <Box sx={{ p: 3 }}>
                {/* Top Bar */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                    <Typography variant="h5" sx={{ fontWeight: "bold", color: "#1976d2" }}>
                        Website Monitoring Dashboard
                    </Typography>
                    <Button variant='contained' onClick={openMonitor} sx={{ bgcolor: "#1976d2", "&:hover": { bgcolor: "#125a9c" } }}>
                        Add Monitor
                    </Button>
                </Box>

                <hr style={{ marginBottom: "20px", border: "0.5px solid #e0e0e0" }} />

                {/* Table Header Actions */}
                <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
                    <Button variant="outlined" sx={{ borderColor: "#1976d2", color: "#1976d2", "&:hover": { bgcolor: "#f0f8ff" } }}>
                        See All Websites
                    </Button>
                </Box>

                {/* Table */}
                <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
                    <Table sx={{ minWidth: 650 }} aria-label="websites table">
                        <TableHead sx={{ bgcolor: "#f5f5f5" }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold", color: "#424242" }}>Website Name</TableCell>
                                <TableCell align="right" sx={{ fontWeight: "bold", color: "#424242" }}>Status</TableCell>
                                <TableCell align="right" sx={{ fontWeight: "bold", color: "#424242" }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {websites.length > 0 ? (
                                websites.map((row, index) => (
                                    <TableRow
                                        key={row.websiteName}
                                        sx={{
                                            bgcolor: index % 2 === 0 ? "#ffffff" : "#f9f9f9",
                                            "&:hover": { bgcolor: "#f1f1f1" }
                                        }}
                                    >
                                        <TableCell component="th" scope="row">
                                            {row.websiteName}
                                        </TableCell>
                                        <TableCell align="right">Active</TableCell>
                                        <TableCell align="right">
                                            <Button size="small" color="primary">
                                                <VisibilityIcon />
                                            </Button>
                                            <Button size="small" color="error">
                                                <DeleteIcon />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={3} align="center" sx={{ py: 4, color: "#757575" }}>
                                        No websites added yet.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>

                    </Table>
                </TableContainer>
            </Box>

            {/* Add Monitor Modal */}
            {addMonitor && (
                <AddMonitorModel
                    open={addMonitor}
                    setOpen={setAddMonitor}
                    setWebsites={setWebsites}
                />
            )}
        </>
    );
}

export default Dashboard;

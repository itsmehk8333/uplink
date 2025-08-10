import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    borderRadius: '8px',
    boxShadow: 24,
    p: 4,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
};


export default function AddMonitorModel({ open, setOpen, setWebsites }) {
    const handleClose = () => setOpen(false);

    const { register, handleSubmit, control, formState: { errors } } = useForm();

    function addWebsiteFunction(data) {
        // console.log("Form Data:", data);
        setWebsites(prev => [...prev , data]) // only if you store list locally
    }

    return (
        <Modal open={open} onClose={handleClose}>
            <Box sx={style}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
                    Add Website to Monitor
                </Typography>

                {/* Website Name */}
                <TextField
                    fullWidth
                    type="text"
                    label="Website Name"
                    placeholder="My Portfolio"
                    {...register("websiteName")}
                />

                {/* Website URL */}
                <TextField
                    fullWidth
                    type="url"
                    label="Website URL"
                    placeholder="https://example.com"
                    {...register("website_Url")}
                />

                {/* Check Frequency */}
                <FormControl fullWidth size="small">
                    <InputLabel>Check Interval</InputLabel>
                    <Controller
                        name="interval"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <Select {...field}>
                                <MenuItem value={1}>1 Minute</MenuItem>
                                <MenuItem value={5}>5 Minutes</MenuItem>
                                <MenuItem value={10}>10 Minutes</MenuItem>
                                <MenuItem value={30}>30 Minutes</MenuItem>
                                <MenuItem value={60}>1 Hour</MenuItem>
                            </Select>
                        )}
                    />
                </FormControl>

                {/* Notifications */}
                <FormControl fullWidth size="small">
                    <InputLabel>Notifications</InputLabel>
                    <Controller
                        name="notification_type"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <Select {...field}>
                                <MenuItem value="email">Email</MenuItem>
                                <MenuItem value="sms">SMS</MenuItem>
                            </Select>
                        )}
                    />
                </FormControl>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2, gap: 1 }}>
                    <Button onClick={handleClose} color="secondary">
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleSubmit(addWebsiteFunction)}
                    >
                        Add Monitor
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
}
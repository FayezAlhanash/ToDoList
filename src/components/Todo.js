import { Card, CardContent, Divider, Grid, IconButton, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import CheckIcon from '@mui/icons-material/Check';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
export default function Todo() {
    return (
        <> <Card sx={{
            minWidth: 275,
            backgroundColor: "#283593",
            marginTop: "10px"
        }} >
            <CardContent>
                <Grid container spacing={2} direction="row"
                    style={{
                        justifyContent: "space-around"
                    }}
                >
                    <Grid item xs={8} >
                        <Typography variant='h5' sx={{ textAlign: "right" }} >
                            المهمة الاولى
                        </Typography>
                        <Typography variant='h6' sx={{ textAlign: "right" }} >
                            المهمة الاولى تفاصيل
                        </Typography>

                    </Grid>
                    <Grid item xs={4}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-around",
                            backgroundColor: "white",
                            textAlign:"left",
                            width: "200px",
                        }}>

                        <IconButton className="iconButton" aria-label="delete" size="small" style={{
                            color: "#8bc34a",
                            backgroundColor: "white",
                            border: "solid #8bc34a 3px"
                        }}>
                            <CheckIcon fontSize="inherit" />
                        </IconButton>

                        <IconButton className="iconButton" aria-label="delete" size="small" style={{
                            color: "#17699a",
                            backgroundColor: "white",
                            border: "solid #1769aa 3px"
                        }}>
                            <EditIcon fontSize="inherit" />
                        </IconButton>
                        <IconButton className="iconButton" aria-label="delete" size="small" style={{
                            color: "#aa2626",
                            backgroundColor: "white",
                            border: "solid #a71e1e 3px"
                        }}>
                            <DeleteIcon fontSize="inherit" />
                        </IconButton>
                    </Grid>
                </Grid>

            </CardContent>
        </Card ></>
    )
}
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Divider, ToggleButton, ToggleButtonGroup } from '@mui/material';
import Todo from './Todo';

export default function TodoList() {
    return (
        <Container maxWidth="sm">

            <Card sx={{ minWidth: 275,
               
             }}>
                <CardContent>
                    <Typography gutterBottom variant='h2'>
                        مهامي
                    </Typography>
                    <Divider />
                    <ToggleButtonGroup style={{ marginTop: "30px" }}>
                        <ToggleButton value="left" >الكل </ToggleButton>
                        <ToggleButton value="center" >منجز </ToggleButton>
                        <ToggleButton value="right" > غير منجز</ToggleButton>
                    </ToggleButtonGroup>
                    <Todo />
                </CardContent>

            </Card>

        </Container>
    );
}
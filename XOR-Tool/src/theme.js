import { createTheme } from "@mui/material";


const theme = createTheme({
    cssVariables: true,
    palette: {
        mode: 'dark',
        primary: {
            main: '#001736'
        },
        background: {
            default: '#044b68',
            paper: '#026086'
        },
        secondary: {
            main: '#ffc54a'
        },
    },
});

export default theme;
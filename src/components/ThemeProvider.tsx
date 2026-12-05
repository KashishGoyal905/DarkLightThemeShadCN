import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

export default function ThemeProvider({
    children,
    ...props
}: ComponentProps<typeof NextThemesProvider>) {
    return (
        <NextThemesProvider
            attribute="class" // Adds/removes the dark class on the HTML element
            defaultTheme="system" // 	Uses the OS preference by default
            enableSystem // Enables automatic system theme detection
            disableTransitionOnChange // Prevents unwanted transition effects during theme changes
            {...props}
        >
            {children}
        </NextThemesProvider>
    );
}
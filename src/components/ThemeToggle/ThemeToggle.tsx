import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export default function ThemeToggle() {
    const { theme, resolvedTheme, setTheme } = useTheme();

    return (
        <>
            <h2>User Theme: {theme}</h2>
            <h2>Resolved Theme: {resolvedTheme}</h2>

            <Button onClick={() => setTheme("light")}>
                Light
            </Button>

            <Button onClick={() => setTheme("dark")}>
                Dark
            </Button>

            <Button onClick={() => setTheme("system")}>
                System
            </Button>
        </>
    );
}
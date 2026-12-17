import java.awt.*;

public class SubMenuDemo  {
    public static void main(String[] args) {
        Frame f=new Frame();
        Button b1=new Button();
        MenuBar mb=new MenuBar();
        Menu m=new Menu("Menu");
        Menu submenu1=new Menu("Submenu");
        MenuItem m1=new MenuItem("first");
        MenuItem m2=new MenuItem("second");
        MenuItem m3=new MenuItem("third");
        MenuItem m4=new MenuItem("fourth");
        m.add(m1);
        m.add(m2);
        submenu1.add(m3);
        submenu1.add(m4);
        m.add(submenu1);

        mb.add(m);
        f.setMenuBar(mb);
        // f.add(mb);

        f.setVisible(true);
        f.setSize(500,500);
        f.setLayout(null);
    }
}

import java.awt.*;
class MenuBarDemo extends Frame
{
    MenuBarDemo()
    {
        MenuBar mb= new MenuBar();
        Menu m1 = new Menu("file");
        Menu m2 = new Menu("edit");

        MenuItem mi1= new MenuItem("open");
        MenuItem mi2= new MenuItem("close");
        MenuItem mi3= new MenuItem("save");
        MenuItem me1= new MenuItem("cut");
        MenuItem me2= new MenuItem("paste");

        mb.add(m1);
        mb.add(m2);

        m1.add(mi1);
        m1.add(mi2);
        m1.add(mi3);
        m2.add(me1);
        m2.add(me2);
        setMenuBar(mb);
        setVisible(true);
        setSize(500,500);
    }
    public static void main(String args[] )
    {
        MenuBarDemo mm= new MenuBarDemo();
    }
}

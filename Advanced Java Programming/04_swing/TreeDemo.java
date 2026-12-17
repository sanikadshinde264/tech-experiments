import javax.swing.*;
import javax.swing.tree.DefaultMutableTreeNode;

public class TreeDemo
{
    TreeDemo()
    {
        JFrame jf = new  JFrame();
        DefaultMutableTreeNode f = new   DefaultMutableTreeNode("SITCOE");
        DefaultMutableTreeNode  a = new   DefaultMutableTreeNode ("CSE");
        DefaultMutableTreeNode  b = new   DefaultMutableTreeNode ("ECE");
        DefaultMutableTreeNode  c= new   DefaultMutableTreeNode ("CIVIL");
        DefaultMutableTreeNode  d = new   DefaultMutableTreeNode ("A&R");
        f.add(a);
        f.add(b);
        f.add(c);
        f.add(d);

        DefaultMutableTreeNode a1 = new  DefaultMutableTreeNode("SY");
        DefaultMutableTreeNode a2 = new  DefaultMutableTreeNode("TY");
        DefaultMutableTreeNode a3 = new  DefaultMutableTreeNode("Btech");
        a.add(a1);
        a.add(a2);
        a.add(a3);

        DefaultMutableTreeNode a1a = new  DefaultMutableTreeNode("DIV A");
        DefaultMutableTreeNode a1b = new  DefaultMutableTreeNode("DIV B");
        DefaultMutableTreeNode a1c = new  DefaultMutableTreeNode("DIV C");
        a1.add(a1a);
        a1.add(a1b);
        a1.add(a1c);
        DefaultMutableTreeNode a2a = new  DefaultMutableTreeNode("DIV A");
        DefaultMutableTreeNode a2b = new  DefaultMutableTreeNode("DIV B");
        DefaultMutableTreeNode a2c = new  DefaultMutableTreeNode("DIV C");
        a2.add(a2a);
        a2.add(a2b);
        a2.add(a2c);

        DefaultMutableTreeNode b1 = new  DefaultMutableTreeNode("SY");
        DefaultMutableTreeNode b2 = new  DefaultMutableTreeNode("TY");
        DefaultMutableTreeNode b3 = new  DefaultMutableTreeNode("Btech");
        b.add(b1);
        b.add(b2);
        b.add(b3);

        JTree jt = new JTree(f);
        jf.add(jt);
        jf.setSize(600,600);
        jf.setVisible(true);
    }
    public static void main(String[] args)
    {
        TreeDemo jd = new  TreeDemo();
    }
}

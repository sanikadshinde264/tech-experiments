import java .awt.*;
class GridBagDiagonalDemo extends Frame
{
    public GridBagDiagonalDemo()
    {
        GridBagLayout gb=new  GridBagLayout();
        setLayout(gb);
        setSize(500,500);
        setVisible(true);
        setBackground(Color.RED);
        Button b1=new Button("1");
        Button b2=new Button("2");
        Button b3=new Button("3");
        Button b4=new Button("4");
        Button b5=new Button("5");

        GridBagConstraints gc=new  GridBagConstraints ();
        gc.fill=GridBagConstraints.BOTH;
        gc.gridx=0;
        gc.gridy=0;
        gc.gridwidth=1;
        gc.gridheight=1;
        add(b1,gc);

        gc.gridx=1;
        gc.gridy=1;
        gc.gridwidth=1;
        gc.gridheight=1;
        add(b2,gc);

        gc.gridx=2;
        gc.gridy=2;
        gc.gridwidth=1;
        gc.gridheight=1;
        add(b3,gc);

        gc.gridx=3;
        gc.gridy=3;
        gc.gridwidth=1;
        gc.gridheight=1;
        add(b4,gc);

        gc.gridx=4;
        gc.gridy=4;
        gc.gridwidth=1;
        gc.gridheight=1;
        add(b5,gc);
    }
    public static void main(String args[])
    {
        GridBagDiagonalDemo gv= new GridBagDiagonalDemo();
    }
}

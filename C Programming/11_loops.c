#include<stdio.h>
void main()
{
	int i,j,k;
	//for loop
	printf("for loop");
	for(i=1;i<=10;i++)
	{
		printf("%d \n",i);
	}
	
	//while loop
	j=1;
	printf("\n while loop:\n");
	while(j<=10)
	{
		printf("%d \n",j);
		j++;
	}
	
	//do-while loop
	k=1;
	printf("\n do-while loop:\n");
	do
	{
		printf("%d \n",k);
		k++;
	}while(k<=10);
}
